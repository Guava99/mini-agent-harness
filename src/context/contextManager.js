export function createInitialMessages(task) {
    return [
        {
          role:"system",
          content:"You are a helpful tool-using agent."
        },
        {
            role:"user",
            content:task
        }
    ];
}
export function addAssistantToolCall(messages,response){
    messages.push({
        role:"assistant",
        content :null,
        toolCall:{
            name:response.name,
            arguments:response.arguments
        }

    });
}
export function addToolResult(messages,toolName,result){
    messages.push({
        role:"tool",
        name:toolName,
        content:String(result)
    });
}

export function getContext(messages) {
    const MAX_MESSAGES = 10;

    // Always preserve the system instruction
    const systemMessage = messages.find(
        message => message.role === "system"
    );

    // Get the latest messages
    const recentMessages = messages
        .filter(message => message.role !== "system")
        .slice(-MAX_MESSAGES);

    return systemMessage
        ? [systemMessage, ...recentMessages]
        : recentMessages;
}
