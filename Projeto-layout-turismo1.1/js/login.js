

function logar(){
    var email = document.getElementById('email').value;
    var senha = document.getElementById('senha').value;
    
    if( email == "admin"){
          if( senha == "admin"){
          }else{
            alert('Senha Incorreta!');
            return 0;
          }
        
         location.href = "index.html";
    }else{
        alert('Usuario Incorreto!');
    }

}