import { $authHost } from "..";

export default class Weather {
    static weatherLinks(key, city) {
        return $authHost.get(`/api/data/2.5/forecast?q=${city}&appid=${key}`)
    }

    // static weatherLinks1(key) {
    //     return $authHost.get(`/api/data/2.5/forecast?q=${}&appid=${key}`)
    // }
}