document.addEventListener('DOMContentLoaded', ()=>{
    const startDate = new Date(1974,6,30,0,0,0,0)
    const days = (Date.now()-startDate.getTime())/(1000*3600*24);
    const years = days/365.25;
    const todaySell = 506*Math.pow(1.1120, years)
    const todayHold = 506*Math.pow(1.1050, years)
    const todayBuy = 506*Math.pow(1.0994, years)
    document.querySelector("#output").innerHTML=`
        <p>Today's Sell: ${todaySell}</p>
        <p>Today's Hold: ${todayHold}</p>
        <p>Today's Buy: ${todayBuy}</p>
        `
        document.querySelector("#goldForm").onsubmit=()=>{
            currentPrice = document.querySelector("#currentPrice").value;
            if(currentPrice<=0){
                alert("Negative numbers not allowed")
            }
            status = ((currentPrice-todayBuy)/(todaySell-todayBuy))*100; 
            document.querySelector("#status").innerHTML=`
            <p>CurrentStatus: ${status}%</p>
            `
        }
    }
)
