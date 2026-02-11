import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css'
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({Info}){
        const INIT_URL = "https://media.istockphoto.com/id/2211312159/photo/konya-village-landscape-photo-with-drone.jpg?s=612x612&w=0&k=20&c=_xiPaIpjbBexfVlVifJriYgJ5TpTZShHS5pwHWYoZKA="

        const HOT_URL = "https://media.istockphoto.com/id/828198028/photo/wood-thermometer.webp?a=1&b=1&s=612x612&w=0&k=20&c=Db111wbzmMrpY5qq5azFXkc5FKEizdb_vIHHPfgvxjA="

        const COLD_URL = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D"

        const RAINY_URL = "https://plus.unsplash.com/premium_photo-1687181324964-a1d9b7aae37a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fHJhaW55JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D"
    
    return(
         <div className="InfoBox">
          <br></br>
        <div className='cardContainer'>
        <Card sx={{ maxWidth: 345 }}>
        <CardMedia
        sx={{ height: 140 }}
        image={Info.humidity > 80 ? RAINY_URL : Info.temp > 15 ? HOT_URL : COLD_URL  }
        title="green iguana"
        />
        <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {Info.city} = {Info.humidity > 80 ?<ThunderstormIcon/> : Info.temp > 15 ? <SunnyIcon/> : <AcUnitIcon />  }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}  component={"span"}>
            <p>Temperature = {Info.temp}&deg;C</p>
            <p>Humidity = {Info.humidity}</p>
            <p>Min Temp = {Info.tempMin}&deg;C </p>
            <p>Max Temp = {Info.tempMax}&deg;C </p>
            <p>The Weather can be Describe as <i>{Info.weather}</i> feels Like {Info.feelsLike}&deg;C</p>
        </Typography>
        </CardContent>
         </Card>
         </div>
        </div>
    )
}