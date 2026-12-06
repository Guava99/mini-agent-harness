const toolRegistry={
    calculator:{
        description:"Multiplies two numbers",
        permission:"allowed",
        validate(args){
            return(
                typeof args.a === "number" &&
                typeof args.b==="number"
            );
        },
        async execute(args){
            return args.a*args.b;
        }
        // async execute(args){
        //     await new Promise(resolve => setTimeout(resolve, 7000));
        //     return args.a * args.b;

        // }
    //     async execute(args){
    //         throw new Error("Simulated tool failure");
    //     }

    },
    getTime:{
        description:"Return current time",
        permission:"allowed",
        validate(args){
            return Object.keys(args).length ===0;
        },
        async execute(){
            return new Date().toLocaleTimeString();
        }
    }
};
export default toolRegistry;