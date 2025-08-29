import Axios from 'axios';
import { useEffect, useState } from 'react';
const CatFact = () => {
    // fetch("https://catfact.ninja/fact")
    // .then((res) => res.json())
    // .then((data) => { console.log(data) })
    const [catFact, setCatFact] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchCatFact = () => {
        setLoading(true);
        Axios.get("https://catfact.ninja/fact")
            .then((res) => {
                setCatFact(res.data.fact)
            })
             .catch(() => {
                setLoading("Oops! Failed to fetch Cat Fact 😢");
            })
            .finally(() => {
                setLoading(false); // stop loading after fetch
            });
    }

    useEffect(() => {
        fetchCatFact();
    }, []);



    return (
        <div className='w-full flex flex-col items-center justify-center bg-gray-200 py-5'>
            <button className='w-50 bg-orange-300 mb-5 p-2' onClick={fetchCatFact}>Generate Cat Fact</button>
            <div className='bg-orange-200 w-3/5 rounded-xl p-5 text-center'>{loading? "Loading..." : catFact}</div>
        </div>

    );
}
export default CatFact;