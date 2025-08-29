import Axios from "axios";
import { useEffect, useState } from "react";

const Excuser = () => {
    const [excuse, setExcuse] = useState("");
    const [loading, setLoading] = useState(false);
    const [hasClicked, setHasClicked] = useState(false);


    const fetchExcuse = (url) => {
        setHasClicked(true);
        setLoading(true);
        Axios.get(url).then((res) => {
            setExcuse(res.data[0].excuse);
        })
            .catch(() => {
                setExcuse("Oops! Failed to fetch excuse 😢");
            })
            .finally(() => {
                setLoading(false); // stop loading after fetch
            });
    }
    useEffect(
        () => {
            fetchExcuse();
        }, []
    );
    return (
        <div className="w-full flex flex-col items-center justify-center bg-purple-300 ">
            <h1 className=" w-full py-4 text-lg bg-purple-500 text-white text-center">GENERATE YOUR EXCUSE</h1>
            <div className="w-3/5 flex justify-between py-5">
                <button className="bg-purple-500 rounded-md py-1 px-4 text-white" onClick={() => { fetchExcuse("https://excuser-three.vercel.app/v1/excuse/family/") }}>Family</button>
                <button className="bg-purple-500 rounded-md py-1 px-4 text-white" onClick={() => { fetchExcuse("https://excuser-three.vercel.app/v1/excuse/party/") }}>Party</button>
                <button className="bg-purple-500 rounded-md py-1 px-4 text-white" onClick={() => { fetchExcuse("https://excuser-three.vercel.app/v1/excuse/office/") }}>Office</button>
            </div>
            <div className="bg-purple-500 rounded-md p-3 w-9/10 text-white text-lg text-center">{!hasClicked
                ? "Click a button to generate an excuse 😊"
                : loading
                    ? "Loading excuse..."
                    : excuse}</div>
        </div>
    )
}
export default Excuser;