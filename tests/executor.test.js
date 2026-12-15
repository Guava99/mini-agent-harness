import {test} from "node:test";
import assert from "node:assert/strict";
import executeTool from"../src/tools/executor.js";
import toolRegistry from "../src/tools/registry.js";
//Test 1: Execute a valid calculator tool 
test("executor should execute a valid calculator tool", async () => {
  const result=await executeTool("calculator",{a:25,b:40});
  assert.equal(result,1000);
  });
  //Test 2:Reject an unknown tool
  test("executor should reject an unknown tool", async () => {
    await assert.rejects(executeTool("unknown_tool",{}),
    /Unknown tool/);
  });
  // Test 3: Reject invalid arguments
test("executor should reject invalid calculator arguments", async () => {
    await assert.rejects(
        executeTool("calculator", {
            a: 25,
            b: "forty"
        }),
        /Invalid arguments/
    );
});

test("executor should retry failed tool execution three times", async () => {
  const originalExecute = toolRegistry.calculator.execute;
  let attempts = 0;

  try {
    // Temporarily simulate a failing calculator
    toolRegistry.calculator.execute = async () => {
      attempts++;
      throw new Error("Simulated tool failure");
    };

    await assert.rejects(
      executeTool("calculator", { a: 25, b: 40 }),
      /Simulated tool failure/,
    );

    // Verify that execution was attempted three times
    assert.equal(attempts, 3);
  } finally {
    // Restore the original calculator
    toolRegistry.calculator.execute = originalExecute;
  }
});


// test("executor should timeout slow tool execution", async () => {
//   const originalExecute = toolRegistry.calculator.execute;

//   try {
//     // Simulate a tool that takes 6 seconds
//     toolRegistry.calculator.execute = async () => {
//       await new Promise((resolve) => setTimeout(resolve, 6000));
//       return 1000;
//     };

//     await assert.rejects(
//       executeTool("calculator", { a: 25, b: 40 }),
//       /Operation timed out/,
//     );
//     assert.equal(cancellationReceived,true);
//   } finally {
//     toolRegistry.calculator.execute =
//      originalExecute;
//   }
// });
test("executor should cancel slow tool execution on timeout", async () => {
    const originalExecute = toolRegistry.calculator.execute;
    let cancellationReceived = false;

    try {
        toolRegistry.calculator.execute = async (_args, { signal }) => {
            return new Promise((resolve, reject) => {
                const timer = setTimeout(() => {
                    resolve(1000);
                }, 6000);

                signal.addEventListener("abort", () => {
                    cancellationReceived = true;
                    clearTimeout(timer);
                    reject(new Error("Tool received cancellation"));
                }, { once: true });
            });
        };

        await assert.rejects(
            executeTool("calculator", { a: 25, b: 40 }),
            /Operation timed out/
        );

        assert.equal(cancellationReceived, true);

    } finally {
        toolRegistry.calculator.execute = originalExecute;
    }
});