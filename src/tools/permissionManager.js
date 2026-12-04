
function checkPermission(tool) {
    if (tool.permission !== "allowed") {
        throw new Error("Tool permission denied");
    }

    return true;
}

export default checkPermission;
