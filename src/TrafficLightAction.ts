//https://phi-lab-next.vercel.app/b14/a4

type Light ="red" |"yellow" | "green";

const getTrafficAction = (light:Light):string => {
    if(light==="red")
    {
        return "Stop";
    }else if (light=== "yellow")
    {
        return "Slow Down";
    }else
    {
        return "Go"
    }
};