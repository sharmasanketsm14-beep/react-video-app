import axios from "axios";

const modifiedaxios = axios.create(
    {
        baseURL : "http://localhost:4000"
    }
)

export default modifiedaxios