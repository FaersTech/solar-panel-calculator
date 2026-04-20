import { useState } from "react";
import NumberScroller from "./NumberScroller"

function SolarData({pvout, panelPower, price, area, image}) {

  const [period, setPeriod] = useState(1)
  
  function energyAmount(){
    return (pvout*panelPower/1000*area*period).toFixed(2)
  }

  function getFormattedEnergy(){
    let amount = energyAmount()
    let isMega = amount/1000 > 1
    return {
      minStep: isMega?0.01:0.1,
      accuracy: isMega?2:1,
      amount: isMega?amount/1000:amount,
      suffix: isMega?'MWh':'kWh'
    }
  }

  function getSavings(){
    return (price*energyAmount()).toFixed(2)
  }

  return (
    <div className={`calculator-widget__right `} style={{backgroundImage: `url(${image})`}}>
      <select onChange={e=>{setPeriod(e.target.value)}} className="period-select fst-italic">
        <option selected value={1}>Per Day</option>
        <option value={30}>Per Month</option>
        <option value={365}>Per Year</option>
      </select>
      <div className="calculator-widget__right__overlay"></div>
      <div className="d-flex flex-column gap-4 calculator-widget__right__content">
        <div className="d-flex flex-column gap-3">
          <div>
            <div className="d-flex gap-2 fs-5 mb-3 fw-bold align-items-center">
            <p className="m-0"> Bill Savings</p>  
            </div>
            <p className="fs-1 fw-bold">
              <NumberScroller value={getSavings()} minStep={1} accuracy={0}></NumberScroller> $
            </p>
          </div> 

          <div>
            <div className="d-flex gap-2 fs-5 mb-3 fw-bold">
              <p className="m-0">Total Energy Generation</p>  
            </div>
            <p className="fs-1 fw-bold">
              <NumberScroller 
                value={getFormattedEnergy().amount} 
                minStep={getFormattedEnergy().minStep}
                accuracy={getFormattedEnergy().accuracy}
              ></NumberScroller> {getFormattedEnergy().suffix}
            </p>
          </div> 

        </div>
        <div className="d-flex flex-column gap-3">
          <div>
            <div className="d-flex justify-content-between">
              <p className="fw-bold title">Panel Power</p>   
              <p className="value"><NumberScroller value={panelPower} minStep={1} accuracy={0}></NumberScroller> W/m²</p>
            </div>
            <p className="note">Nameplate capacity of PV devices.</p>
          </div>
          <div>
            <div className="d-flex justify-content-between">
              <p className="fw-bold title">Daily PV Power Potential</p>   
              <p className="value"><NumberScroller value={pvout}></NumberScroller> kWh</p>
            </div>
            {/* <p className="note">The amount of energy that a module with a capacity of 1 kW/m² can generate per day.</p> */}
          </div>
        </div> 

        <a className="elementor-button" href="https://faers.tech/contact/">Contact us now</a>
      </div>
    </div>
  );
}

export default SolarData;
