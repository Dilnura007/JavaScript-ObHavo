const api = "https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=5c620a535dc59ce593c27c2e0d11c857`))"

const Data = async (url) => {
    const sorov = await fetch(url)
    if (sorov.status != 200) {
        throw new Error(sorov.status).message
    }
    const javob = await sorov.json()
    return javob
}
Data(api)
    .then((data) => console.log(data))
    .catch((err) => console.log(err))
    