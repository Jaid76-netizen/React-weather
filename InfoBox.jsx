import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import "./serachBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import SunnySnowingIcon from '@mui/icons-material/SunnySnowing';

function InfoBox({info}) {

   let COLD_IMG = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500";
    let HOT_Img = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500";
    let RAINY_IMG = "https://media.istockphoto.com/id/498063665/photo/rainy-landscape.webp?a=1&b=1&s=612x612&w=0&k=20&c=hOE6L7f7OoSKUW1Q4tR27GoEkOU_ywKJGCvSO77SeZg=";


  return (
    <div className='card'>
       <Card sx={{  width: 345, height: 400,  }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="190"
          // image="https://media.istockphoto.com/id/2193354793/photo/light-trail-through-clouds-composite-image.webp?a=1&b=1&s=612x612&w=0&k=20&c=pB79--8vsvMJqLfeqrZoASEo4NJqKZyFDLucfcwYpUY="
          image={info.temp > 15 ? HOT_Img : info.humidity > 80 ? RAINY_IMG : COLD_IMG}
          alt="green iguana"


        />
        <CardContent>
          {/* <Typography gutterBottom variant="h5" component="div"> */}
            <h1 style={{textAlign: "center"}}>City : {info.CityName} {info.temp > 15 ? <SunnyIcon /> : info.humidity > 80 ? <SunnySnowingIcon /> : <AcUnitIcon />}</h1>
      
          {/* </Typography> */}
          <Typography variant="body2" component="div" sx={{ color: 'text.secondary' , textAlign:"center" }}>
           <p>feelsLike: {info.feelsLike}<br />
           humidity: {info.humidity}&deg;C<br />
           temp: {info.temp}&deg;C<br />
            tempMin: {info.tempMin}&deg;C <br />
           weather: {info.weather}</p>
          </Typography>
        </CardContent>
      </CardActionArea>
     
    </Card>
    </div>
  )
}

export default InfoBox