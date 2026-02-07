import { useState, useEffect} from 'react'
const currencies = [
  "AED","AFN","ALL","AMD","ANG","AOA","ARS","AUD","AWG","AZN","BAM","BBD","BDT","BGN","BHD","BIF","BMD","BND","BOB","BRL","BSD","BTN","BWP","BYN","BZD","CAD","CDF","CHF","CLF","CLP","CNH","CNY","COP","CRC","CUP","CVE","CZK","DJF","DKK","DOP","DZD","EGP","ERN","ETB","EUR","FJD","FKP","FOK","GBP","GEL","GGP","GHS","GIP","GMD","GNF","GTQ","GYD","HKD","HNL","HRK","HTG","HUF",'INR',"IDR","ILS","IMP","IQD","IRR","ISK","JEP","JMD","JOD","JPY","KES","KGS","KHR","KID","KMF","KRW","KWD","KYD","KZT","LAK","LBP","LKR","LRD","LSL","LYD","MAD","MDL","MGA","MKD","MMK","MNT","MOP","MRU","MUR","MVR","MWK","MXN","MYR","MZN","NAD","NGN","NIO","NOK","NPR","NZD","OMR","PAB","PEN","PGK","PHP","PKR","PLN","PYG","QAR","RON","RSD","RUB","RWF","SAR","SBD","SCR","SDG","SEK","SGD","SHP","SLE","SLL","SOS","SRD","SSP","STN","SYP","SZL","THB","TJS","TMT","TND","TOP","TRY","TTD","TVD","TWD","TZS","UAH","UGX","USD","UYU","UZS","VES","VND","VUV","WST","XAF","XCD","XCG","XDR","XOF","XPF","YER","ZAR","ZMW","ZWG","ZWL"
];
// let api='https://v6.exchangerate-api.com/v6/97a5878e417e29c9e55493ce/latest/inr'

function BoxesIN({Ctype, setinput, setinputC}){
  return <div>
    <label htmlFor="">{Ctype}</label>
    <br />
    <input type="number" name="" id="" className='border rounded-md p-2' placeholder={Ctype} onChange={(e)=>{setinput(e.target.value)}}/>
    <select name="" id="" className='border rounded-md p-2 ml-2' onChange={(e)=>{setinputC(e.target.value)}}>
      {currencies.map((e)=><option className='text-black' key={e} value={e}>{e}</option>)}
    </select>
  </div>
}
function BoxesOU({Ctype, output, setoutC}){
  return <div>
    <label htmlFor="">{Ctype}</label>
    <br />
    <input type="text" value={Number(output||0).toFixed(2)} className='border rounded-md p-2' readOnly/>
    <select name="" id="" className='border rounded-md p-2 ml-2' onChange={(e)=>{setoutC(e.target.value)}}>
      {currencies.map((e)=><option className='text-black' key={e} value={e}>{e}</option>)}
    </select>
  </div>
}

export default function App(){
  // const [url,seturl]=useState('https://v6.exchangerate-api.com/v6/97a5878e417e29c9e55493ce/latest/')
  let url='https://v6.exchangerate-api.com/v6/97a5878e417e29c9e55493ce/latest/'
  const [input, setinput]=useState(0)
  const [output, setoutput]=useState(0)
  const [inputC,setinputC]=useState('AMD')
  const [outC,setoutC]=useState('AMD')

  useEffect(()=>{
      fetch(url+inputC)
      .then((e)=>e.json())
      .then((e)=>{
        console.log(e.conversion_rates[outC])
        // console.log(typeof(e.conversion_rates[outC]))
        setoutput(e.conversion_rates[outC])}).catch(
          (e)=>{console.log(e)}
        )
  },[inputC,outC])

  
  return <div className='flex h-screen bg-green-400 justify-center'>
    <div className='bg-black flex w-1/4 flex-wrap rounded-md p-2 text-white'>
    <h1 className='text-3xl my-3'>Currency Converter</h1>
    <BoxesIN Ctype={'Input Currency'} setinput={setinput} setinputC={setinputC} inputC={inputC}/>
    <br />
    <BoxesOU Ctype={'Converted Currency'} output={output*input||0} setoutC={setoutC}/>
  </div>
  </div>
}