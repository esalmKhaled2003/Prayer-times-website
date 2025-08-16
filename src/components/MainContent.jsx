import React from "react";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Prayer from "./Prayer";
import axios from "axios";
import { useState, useEffect } from "react";
import prayerImg from "../assets/ChatGPT Image 13 يوليو 2025، 03_04_19 ص.png";
import moment from "moment";
import 'moment/dist/locale/ar-ly';


moment.locale('ar-ly');
export default function MainContent() {

  
  // States
  const[nextPrayerIndex,setNextPrayerIndex] =useState(4);
  const [timings, setTimings] = useState({
    Fajr: "04:18",
    Dhuhr: "13:00",
    Asr: "16:37",
    Maghrib: "19:58",
    Isha: "21:30",
  });
  const [remainingTime, setRemainingTime] = useState("");

  const [selectedCity, setSelectedCity] = useState({
    diplayName: "القاهرة",
    apiName: "Cairo",
  });

  const [today,setToday] = useState("");
  

  const avilableCities = [
  {
    diplayName:"القاهرة",
    apiName: "Cairo"
  },
  {
    diplayName:"المنصورة",
    apiName:"El Mansoura"
  },
  {
    diplayName:"اسوان",
    apiName:"Aswan"
  }]

  const prayersArray =[
    {key:"Fajr",displayName: "الفجر"},
    {key:"Dhuhr",displayName: "الضهر"},
    {key:"Asr",displayName: "العصر"},
    {key:"Maghrib",displayName: "المغرب"},
    {key:"Isha",displayName: "العشاء"},
  ];



//1
  useEffect(() => {
    const getTimings = async () => {
      const response = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?city=${selectedCity.apiName}&country=Egypt&method=5`
      );
      setTimings(response.data.data.timings);
    };
    getTimings();
  }, [selectedCity]);
//2
  useEffect(()=>{

    const t = moment();
    setToday(t.format("MMM Do YYYY | hh:mm"))
    
    const interval = setInterval (()=>{
      setupCountdownTimer();
    },1000);
    return () => clearInterval(interval);
  },[timings]);


  const setupCountdownTimer = () =>{
    const momentNow = moment();

    let PrayerIndex = 2;

    if (momentNow.isAfter(moment(timings['Fajr'], "hh:mm")) &&
        momentNow.isBefore(moment(timings['Dhuhr'], "hh:mm"))){
          PrayerIndex = 1;
    }
    else if (momentNow.isAfter(moment(timings['Dhuhr'], "hh:mm")) &&
             momentNow.isBefore(moment(timings['Asr'], "hh:mm"))){
              PrayerIndex = 2;
    }
    else if (momentNow.isAfter(moment(timings['Asr'], "hh:mm")) && 
             momentNow.isBefore(moment(timings['Maghrib'], "hh:mm"))){
              PrayerIndex = 3;
    }
    else if (momentNow.isAfter(moment(timings['Maghrib'], "hh:mm")) && 
             momentNow.isBefore(moment(timings['Isha'], "hh:mm"))){
              PrayerIndex = 4;
    }
    else {
      PrayerIndex = 0
    }

    setNextPrayerIndex(PrayerIndex);

    //after Know what next prayer is ,we can setup countdown timer by getting the payer's time
    const nextPrayerObject = prayersArray[PrayerIndex];
    const nextPrayerTime = timings[nextPrayerObject.key];
    const nextPrayerTimeMoment = moment(nextPrayerTime, "hh:mm");
    // الوقت القادم - الوقت الحالي
    let remainingTime = moment(nextPrayerTime, "hh:mm").diff(momentNow);

    if(remainingTime < 0){
      const midNightDiff = moment("23:59:59","hh:mm:ss").diff(momentNow);
      const fajrToMidNight = nextPrayerTimeMoment.diff( 
        moment("00:00:00","hh:mm:ss").diff(momentNow));

      const totaldiff =midNightDiff + fajrToMidNight;

      remainingTime = totaldiff;
  }

   

    const durationRemainingTime =moment.duration(remainingTime);

    setRemainingTime(`${durationRemainingTime.seconds()} :
    ${durationRemainingTime.minutes()} :
    ${durationRemainingTime.hours()}`)

      

  };

  

  const handleCityChange = (event) => {
    const cityObject = avilableCities.find((city)=>{
      return (city.apiName == event.target.value)
    })
    setSelectedCity(cityObject);
  };

  return (
    <>
      {/* Top Row */}
      <Grid
        container
        justifyContent="space-between"
        alignItems="center"
        style={{ marginTop: "30px" }}
      >
        <Grid size={3}>
          <Stack direction="column" alignItems="flex-start">
            <h2>{today}</h2>
            <h1>{selectedCity.diplayName}</h1>
            
          </Stack>
        </Grid>
        <Grid size={3}></Grid>
        <Grid size={3}>
          <Stack direction="column" alignItems="flex-end">
            <h2>المتبقي حتى صلاة {" "}
            {prayersArray[nextPrayerIndex].displayName}</h2>
            <h1>{remainingTime}</h1>
          </Stack>
        </Grid>
        <Grid size={3}></Grid>
      </Grid>

      <Divider
        style={{ borderColor: "black", opacity: "0.1", marginTop: "20px" }}
      />

      {/* prayers cards */}
      <Stack direction="row" justifyContent="space-between" marginTop="50px">
        <Prayer
          prayerName={"الفجر"}
          prayerTime={timings.Fajr}
          prayerImage={prayerImg}
        />
        <Prayer
          prayerName={"الضهر"}
          prayerTime={timings.Dhuhr}
          prayerImage={prayerImg}
        />
        <Prayer
          prayerName={"العصر"}
          prayerTime={timings.Asr}
          prayerImage={prayerImg}
        />
        <Prayer
          prayerName={"المغرب"}
          prayerTime={timings.Maghrib}
          prayerImage={prayerImg}
        />
        <Prayer
          prayerName={"العشاء"}
          prayerTime={timings.Isha}
          prayerImage={prayerImg}
        />
      </Stack>

      {/* {Select city} */}
      <Stack
        direction="row"
        justifyContent={"center"}
        style={{ marginTop: "40px" }}
      >
        <FormControl style={{ width: "20%" }}>
          <InputLabel id="demo-simple-select-label">
            <span style={{ color: "black" }}>المدينة</span>
          </InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            // value={age}
            label="Age"
            onChange={handleCityChange}
          >
            {avilableCities.map((city) => (
              <MenuItem value={city.apiName} key={city.apiName}>
                {city.diplayName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
    </>
  );
}
