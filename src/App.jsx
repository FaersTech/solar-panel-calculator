import { useEffect, useState } from "react";
import SolarData from "./components/SolarData";
import PRICES from './data/electricity_price.json'
import PRODUCTS from './data/products.json'

const DEFAULT_PRICE = 0.08

function App() {
  const [countries, setCountries] = useState([])
  const [country, setCountry] = useState("")
  const [price, setPrice] = useState(null)
  const [area, setArea] = useState(1)
  const [regions, setRegions] = useState([])
  const [region, setRegion] = useState("")
  const [panelIndex, setPanelIndex] = useState(0)
  const [solarData, setSolarData] = useState(null)
  const [countrySolarData, setCountrySolarData] = useState(null)
  const [regionSolarData, setRegionSolarData] = useState(null)
  const [showPriceWarning, setShowPriceWarning] = useState(false)

  useEffect(()=>{
    fetchContries()
  }, [])

  useEffect(()=>{
    setSolarData(countrySolarData)
  }, [countrySolarData])

  useEffect(()=>{
    if(regionSolarData) setSolarData(regionSolarData)
    else setSolarData(countrySolarData)
  }, [regionSolarData])

  useEffect(()=>{
    if(!country){
      setRegions([])
      setCountrySolarData(null)
      setPrice(null)
      return
    }
    const URL = "https://api.globalsolaratlas.info/country/"+country
    const promise = fetch(URL);
    promise.then((response)=>{
      response.json().then((data)=>{
          let _price = PRICES.filter((el)=>{
            return el.country.includes(data.name_en) || data.name_en.includes(el.country)
          })
          setPrice(_price.length?_price[0].cost.toFixed(2):DEFAULT_PRICE)
          setShowPriceWarning(!_price.length)
          setRegions(data.regions?data.regions:[])
          setCountrySolarData(data.dataset.solar.data)
      })
    })
  }, [country])

  useEffect(()=>{
    if(!region){
      setRegionSolarData(null)
      return
    }
    const URL = "https://api.globalsolaratlas.info/country/"+country+'/'+region
    const promise = fetch(URL);
    promise.then((response)=>{
      response.json().then((data)=>{
        setRegionSolarData(data.dataset.solar.data)
      })
    })
  }, [region])

  function fetchContries(){
    const URL = "https://api.globalsolaratlas.info/country"
    const promise = fetch(URL);
    promise.then((response)=>{
      response.json().then((data)=>{
          setCountries(TWNFix(data))
      })
    })          
  } 

  function TWNFix(_countries){
    const index = _countries.findIndex(el => el.code == 'TWN')
    _countries[index].name_en = 'Taiwan'
    return _countries
  }

  return (
    <div className="calculator-widget d-flex gap-4">
      <div className="d-flex flex-column gap-3 justify-content-between">
        <div className="d-flex flex-column gap-3">
          <div className="d-flex flex-column">
            <label>Panel Type</label>
            <select onChange={(e)=>{setPanelIndex(e.target.value)}}>
              {PRODUCTS.map((el, i)=>{
                return <option value={i}>{el.name}</option>
              })}
            </select>
          </div> 
          <div className="d-flex flex-column">
            <label>Country</label>
            <select onChange={(e)=>{setCountry(e.target.value)}}>
                <option selected value=""> -- select an option -- </option>
                {countries.map((el) => {
                  return <option key={el.countryCode} value={el.countryCode}>{el.name_en}</option>
                })}
            </select>
          </div> 
          {regions.length>0 && <div className="d-flex flex-column">
            <label>Region</label>
            <select onChange={(e)=>{setRegion(e.target.value)}}>
                {regions && <option selected value=""> -- select an option -- </option>}
                {regions.map((el) => {
                  return <option key={el.regionCode} value={el.regionCode}>{el.name_en}</option>
                })}
            </select>
          </div> }
        </div>
        <div className="d-flex flex-column gap-3">
          <div className="d-flex flex-column">
            <label>Electricity Rate ($/kWh)</label>
            {showPriceWarning && <p className="text-danger text-wrap">We couldn't find data for your country. <br/> An average value has been used instead.</p>}
            <input type="number" step={0.01} min={0} value={price} onChange={(e)=>{setPrice(e.target.value)}}></input>
          </div>
          <div className="d-flex flex-column">
            <label>Panel Area <span style={{textTransform: 'lowercase'}}>(m²)</span></label>
            <input type="number" min={0} value={area} onChange={(e)=>{setArea(e.target.value)}}></input>
          </div>
        </div>
      </div>
      {<SolarData
        image={PRODUCTS[panelIndex].image}
        pvout={solarData?solarData.PVOUT_median.toFixed(2):0}
        panelPower={PRODUCTS[panelIndex].power??0}
        price={price??0}
        area={area??0}
      ></SolarData>}
    </div>
  );
}

export default App;
