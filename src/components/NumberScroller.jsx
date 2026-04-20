import { useEffect, useState } from "react"

function NumberScroller({value, time=500, defaultString="0", minStep=0, accuracy=2}) {
  const [currentValue, setCurrentValue] = useState(0)
  const [intervalId, setIntervalId] = useState(null)
  const [step, setStep] = useState(0)

  useEffect(()=>{    
    if(intervalId) clear()
    if(Number(value) - currentValue == 0) return

    let _id = null
    let interval = 10
    let _step = (Number(value) - currentValue)/(time/interval)

    if(Math.abs(_step) < Math.abs(minStep)) {
      interval *= Math.abs(minStep/_step)
      _step *= Math.abs(minStep/_step)
    }

    setStep(_step)
    if(interval > time) return
    
    _id = setInterval(()=>{
      setCurrentValue(p=>p+_step)
    }, interval)
    setIntervalId(_id) 

  }, [value])

  useEffect(()=>{
    if(!intervalId) return
    if(Math.abs(currentValue - Number(value)) < Math.abs(step/2)) clear()
  }, [currentValue])

  function clear(){
    clearInterval(intervalId) 
    setIntervalId(null)
  }

  function getStringValue() {
    if(!currentValue) return defaultString
    let formattedValue = accuracy?currentValue.toFixed(accuracy):Math.round(currentValue)
    return Math.max(formattedValue, 0)
  }

  return (
    <span className={`number-scroller ${intervalId?'active':''}`}>{getStringValue().toLocaleString()}</span>
  );
}

export default NumberScroller;
