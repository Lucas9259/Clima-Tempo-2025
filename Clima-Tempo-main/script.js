const apiKey = "d102ce6f8a7f8c61a416505fdeb98697";

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');
  
// --- MUDANÇA AQUI: Adicionado &units=metric&lang=pt ---
// Isso pede a temperatura em Celsius e a descrição em português diretamente da API
const url = (city) => `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt`; 


async function getWeatherByLocation(city){
        // Usamos a URL que já retorna português e Celsius
        const resp = await fetch(url(city), 
             { mode: "cors" });
         const respData = await resp.json();
     
           addWeatherToPage(respData);
           
           // Apenas para debug, veja a resposta completa no console
           console.log(respData); 
     }
     
      function addWeatherToPage(data){
          // --- MUDANÇA AQUI: Não precisamos mais da função KtoC ---
          // A API já nos dá a temperatura em Celsius (data.main.temp)
          const temp = Math.floor(data.main.temp); 
          
          // A descrição (data.weather[0].description) já virá em português, ex: "chuva leve"
          const descricao = data.weather[0].description;


          const weather = document.createElement('div')
          weather.classList.add('weather');

          weather.innerHTML = `
          <h2><img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" /> ${temp}°C <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" /></h2>
          <!-- A descrição já está em português -->
          <small>${descricao.charAt(0).toUpperCase() + descricao.slice(1)}</small>
          
          `;


        //   cleanup 
          main.innerHTML= "";
           main.appendChild(weather);
      };


     // --- MUDANÇA AQUI: Função KtoC não é mais necessária, pode ser removida ---
    //  function Ktoc(K){
    //      return Math.floor(K - 273.15);
    //  }



     form.addEventListener('submit',(e) =>{
        e.preventDefault();

        const city = search.value;

        if(city){
            getWeatherByLocation(city)
        }
        
        // --- MUDANÇA AQUI: Este bloco de tradução manual foi removido/simplificado ---
        // Não é mais necessário porque a API faz o trabalho pesado para nós.
        // const traducoes = { ... }; 
        // const condicao = ... ;
        // ...
     });