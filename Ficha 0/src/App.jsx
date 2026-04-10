import "./App.css";

import Tarjeta from "./Components/Ui/Tarjeta";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  return (
    <div>
      <Tarjeta
        nombre="Hola"
        enlace="https://www.xn--pearol-xwa.org/home"
        imagen="https://www.unir.net/wp-content/uploads/2024/02/La-importancia-de-la-programacion-segura-o-desarrollo-seguro-de-software.jpg"
      ></Tarjeta>
      <Tarjeta
        nombre="Mundo"
        enlace="https://espacioanimal.uy/gatos/"
        imagen="https://nupec.com/wp-content/uploads/2021/02/Captura-de-pantalla-2021-02-08-a-las-13.59.48.png"
      ></Tarjeta>
      <Tarjeta
        nombre="Renzo Malzone"
        imagen="https://scontent.fmvd4-1.fna.fbcdn.net/v/t39.30808-6/434142576_10225174957705247_2885016814312562723_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=iDv3sgMG-YYQ7kNvwE1U3Oh&_nc_oc=Adqj3sRxcd1rm2DvbvBbA3mVnzMChhvNR_PHkHdk7bDrOP7EWXJbZGGLcR-Jsp3HIcc&_nc_zt=23&_nc_ht=scontent.fmvd4-1.fna&_nc_gid=spk5y8QFMRye_v-e1PnTmg&_nc_ss=7a389&oh=00_Af3TZ0aOdgYQIoK5H0EWT9Lg9bpIr1i7vJT8b6DFNRjsOw&oe=69DE0B4A"
        enlace="https://www.facebook.com/elrennzito"
      ></Tarjeta>
    </div>
  );
}

export default App;
