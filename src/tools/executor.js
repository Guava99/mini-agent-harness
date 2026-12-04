
import toolRegistry from "./registry.js";
import checkPermission from "./permissionManager.js";

async function executeTool(toolName, args) {
    const tool = toolRegistry[toolName];

    // Check 1: Tool exists
    if (!tool) {
        throw new Error(`Unknown tool: ${toolName}`);
    }

    // Check 2: Permission
    checkPermission(tool);

    // Check 3: Validate arguments
    if (!tool.validate(args)) {
        throw new Error(`Invalid arguments for ${toolName}`);
    }

    console.log(`Executing tool: ${toolName}`);

    const result = await tool.execute(args);

    console.log(`Tool completed: ${toolName}`);

    return result;
}

export default executeTool;
