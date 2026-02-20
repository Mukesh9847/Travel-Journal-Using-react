import mustangImg from "./images/mustang.jpg";
import pokhara from './images/pokhara.jpg';
import anapurna from"./images/anapurna.jpg";
export default [
        {
        id: 1,
        img: {
            src: mustangImg,
            alt: "Image of mountain and himalayas from Mustang"
        },
        title: "Mustang",
        country: "Nepal",
        googleMapsLink: "https://www.google.com/maps/place/Mustang/@28.9475702,83.536223,10z/data=!3m1!4b1!4m6!3m5!1s0x39be6c7eb19f2ab7:0x2c40a8c5a03d3c04!8m2!3d28.9985065!4d83.8473015!16zL20vMDhjbHNi?entry=ttu&g_ep=EgoyMDI2MDIxNy4wIKXMDSoASAFQAw%3D%3D"


    ,
        dates: "12 Jan, 2021 - 24 Jan, 2021",
        text: `Mustang, often called the “Last Forbidden Kingdom,” lies deep in the Himalayas of Nepal. 
        🏔️ Its rugged cliffs, snow‑capped peaks like Dhaulagiri, and vast high‑altitude deserts create a dramatic 
        landscape unlike anywhere else. Ancient monasteries, Tibetan culture, and windswept valleys make Mustang both
         spiritually rich and visually breathtaking`
    },
    {
        id: 2,
        img: {
            src: pokhara,
            alt: "Morning view showing lake and himalayas from pokhara"
        },
        title: "Pokhara",
        country: "Nepal",
        googleMapsLink: "https://www.google.com/maps/place/Pokhara/@28.2096,83.9856,12z",
        dates: "15 Mar, 2022 - 22 Mar, 2022",
        text: `Pokhara, known as the “City of Lakes,” is a jewel of the Himalayas. Its serene Phewa Lake
         reflects the snowy Annapurna range, while lush valleys and vibrant culture make it a gateway to 
         trekking adventures and a haven of natural beauty.`
    },
    {
        id: 3,
        img: {
            src: anapurna,
            alt: "Annapurna Base Camp"
        },
        title: "Annapurna Base Camp",
        country: "Nepal",
        googleMapsLink: "https://www.google.com/maps/place/Annapurna+Base+Camp/@28.5300,83.8790,15z",
        dates: "10 Apr, 2022 - 20 Apr, 2022",
        text: `Annapurna Base Camp, at 4,130 meters, is a breathtaking amphitheatre surrounded by towering peaks
         like Annapurna I and Machhapuchhre. The trek passes through rhododendron forests, Gurung villages, and 
         glacial valleys, offering one of Nepal’s most rewarding Himalayan experiences.`
    }
];
