//https://phi-lab-next.vercel.app/b14/a4


const calculateWeeklyTotal = (expenses:number[]):number => {


    if(expenses.length===0)
    {
        return 0;
    }

    return expenses.reduce((sum,amount)=>sum+amount,0);
    
};