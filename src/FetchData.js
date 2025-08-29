import { useState } from "react";
import Axios from "axios";
const FetchData = () => {
    const [name, setName] = useState("");
    const [predictedAge, setPredictedAge] = useState(null);
    const [loading, setLoading] = useState(false); // NEW state for loading
    const [error, setError] = useState(null);
    const fetchAge = () => {
        if (!name) {
            setError("Please enter a name first");
            return;
        }
        setLoading(true);   // show loading
        setError(null);     // reset error
        setPredictedAge(null);

        Axios.get(`https://api.agify.io/?name=${name}`)
            .then((res) => {
                setPredictedAge(res.data);
                setName("");
            })
            .catch(() => {
                setError("Failed to fetch data. Try again.");
            })
            .finally(() => {
                setLoading(false);
                 // hide loading
            });
            
    }

    return (
        <div className="w-full flex flex-col items-center justify-center bg-gray-200 py-3">
            <div className="w-3/5 flex flex-row max-md:flex-col items-center justify-center min-md:mb-10 max-md:mb-5">
                <input value={name} className="w-1/2 max-md:w-full h-12 border-[2px] border-green-200 rounded-2xl py-1 px-2 min-md:mr-2 max-md:mb-3 bg-white" onChange={(event) => {
                     setName(event.target.value);
                }} />
                <button className="h-10 max-md:w-full bg-black py-1 px-3 rounded-md border-white text-white outline-none focus:outline-none focus:ring-0" onClick={fetchAge}>{loading ? "Loading..." : "Get Age"}</button></div>
            <div className="w-2/5 max-md:w-4/5">

                {loading && (
                    <p className="bg-black text-white p-2 rounded-md text-lg text-center">Fetching data...</p>
                )}
                {error && (
                    <p className="bg-red-500 text-white p-2 rounded-md mb-2">{error}</p>
                )}
                {predictedAge && (
                    <>
                        <h1 className="bg-black text-white p-2 rounded-md text-lg mb-2">
                            Name: {predictedAge.name}
                        </h1>
                        <h1 className="bg-black text-white p-2 rounded-md text-lg mb-2">
                            Predicted age: {predictedAge.age}
                        </h1>
                        <h1 className="bg-black text-white p-2 rounded-md text-lg">
                            Predicted count: {predictedAge.count}
                        </h1>
                    </>
                )}</div>

        </div>
    )
}
export default FetchData;