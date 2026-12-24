import { useState } from "react";
import Input from "./components/Input";
import Output from "./components/Output";
import Button from "./components/Button";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import Swap from "./components/Swap";

function App() {
  const [From, setFrom] = useState(0);
  const [To, setTo] = useState(0);

  const [FromCurrency, setFromCurrency] = useState("USD");
  const [ToCurrency, setToCurrency] = useState("NPR");

  const Currency = useCurrencyInfo(FromCurrency);
  const currencyCodes = Object.keys(Currency);

  const convert = () => {
    const rate = Currency[ToCurrency];
    const result = Number(From) * rate;

    setTo(result.toFixed(2));
  };

  const swap=() => {
    const tempCurrency = FromCurrency;
    setFromCurrency(ToCurrency);
    setToCurrency(tempCurrency);

    const tempAmount = From;
    setFrom(To);
    setTo(tempAmount);
  };

  return (
    <div className="w-max h-auto bg-gray-500 shadow-lg border-7 border-gray-600 flex flex-col justify-center mx-auto my-40 rounded-2xl">
      <Input
        From={From}
        setFrom={setFrom}
        Currency={FromCurrency}
        setCurrency={setFromCurrency}
        currencyCodes={currencyCodes}
      />

      <Swap swap={swap} />

      <Output
        To={To}
        setTo={setTo}
        Currency={ToCurrency}
        setCurrency={setToCurrency}
        currencyCodes={currencyCodes}
      />

      <Button convert={convert} />
    </div>
  );
}

export default App;
