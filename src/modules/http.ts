import * as http from "http";
import * as https from "https";

export function httpGet(url: string) {

    return new Promise((resolve, reject) => {
        let data = "";
        let client: any = http;

        if (url.startsWith("https")) {
            client = https;
        }

        client
            .get(url, res => {
                res.on("data", chunk => (data += chunk));
                res.on("end", () => resolve(data));
                res.on("close", () => reject());
            })
            .on("error", () => reject());
    });
}

export async function getData(url: string) {
    try {
        return Promise.resolve(await httpGet(url));
    } catch (e) {
        return Promise.resolve(null);
    }
}
