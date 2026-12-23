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

export default useCurrencyInfo;