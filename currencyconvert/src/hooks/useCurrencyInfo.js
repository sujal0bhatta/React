import { useState, useEffect } from "react";

const useCurrencyInfo = (currency) => {
    const [data, setData] = useState({});

    useEffect(() => {
        fetch(`https://open.er-api.com/v6/latest/${currency}`)
            .then((response) => response.json())
            .then((data) => setData(data.rates));
    }, [currency]);

   // console.log(data);
    return data;
};

// Custom hook to fetch currency information based on the selected currency. It uses the useState and useEffect hooks from React to manage state and side effects. The hook fetches data from an external API and returns the exchange rates for the specified currency.
export default useCurrencyInfo;