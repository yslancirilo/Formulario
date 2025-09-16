function formatCEP() {
 var cep = document.getElementById('CEP').value;
 cep = cep.slice(0,10)
 if(cep[2]!= "."){
    if(cep[2]!= undefined){
        document.getElementById('CEP').value=cep.slice(0,2)+"."+cep[2]
    }
 }
 if(cep[6]!= "-"){
    if(cep[6]!= undefined){
        document.getElementById('CEP').value=cep.slice(0,6)+"-"+cep[6]
    }
 }
}

function formatCPF() {
 var cpf = document.getElementById('CPF').value;
 cpf = cpf.slice(0,14)
 if(cpf[3]!= "."){
    if(cpf[3]!= undefined){
        document.getElementById('CPF').value=cpf.slice(0,3)+"."+cpf[3]
    }
 }
 if(cpf[7]!= "."){
    if(cpf[7]!= undefined){
        document.getElementById('CPF').value=cpf.slice(0,7)+"."+cpf[7]
    }
 }
 if(cpf[11]!= "-"){
    if(cpf[11]!= undefined){
        document.getElementById('CPF').value=cpf.slice(0,11)+"-"+cpf[11]
    }
 }
}

function formatPhone() {
 var phone = document.getElementById('telefone').value;
 phone = phone.slice(0,16)
 if(phone[0]!= "("){
    if(phone[0]!= undefined){
        document.getElementById('telefone').value="("+phone[0]
    }
 }
 if(phone[3]!= ")" ){
    if(phone[3]!= undefined){
        document.getElementById('telefone').value=phone.slice(0,3)+") "+phone[3]
    }
 }
 if(phone[6]!= " "){
    if(phone[6]!= undefined){
        document.getElementById('telefone').value=phone.slice(0,6)+" "+phone[6]
    }
 }
 if(phone[11]!= "-"){
    if(phone[11]!= undefined){
        document.getElementById('telefone').value=phone.slice(0,11)+"-"+phone[11]
    }
 }
}

function formatCNPJ() {
    var cnpj = document.getElementById('CNPJ').value;
    cnpj = cnpj.slice(0,19)
    if(cnpj[2]!= "."){
       if(cnpj[2]!= undefined){
           document.getElementById('CNPJ').value=cnpj.slice(0,2)+"."+cnpj[2]
       }
    }
    if(cnpj[6]!= "."){
       if(cnpj[6]!= undefined){
           document.getElementById('CNPJ').value=cnpj.slice(0,6)+"."+cnpj[6]
       }
    }
    if(cnpj[10]!= "/"){
       if(cnpj[10]!= undefined){
           document.getElementById('CNPJ').value=cnpj.slice(0,10)+"/0001-"+cnpj[10]
       }
    }
   }
   
   function formatCod() {
    var cod = document.getElementById('codigo').value;
    cod = cod.slice(0,19)
    if(cod[2]!= "_"){
       if(cod[2]!= undefined){
           document.getElementById('codigo').value=cod.slice(0,2)+"_"+cod[2]
       }
    }
    if(cod[5]!= "/"){
       if(cod[5]!= undefined){
           document.getElementById('codigo').value=cod.slice(0,5)+"//"+cod[5]
       }
    }
    if(cod[10]!= "-"){
       if(cod[10]!= undefined){
           document.getElementById('codigo').value=cod.slice(0,10)+"-"+cod[10]
       }
    }
    if(cod[14]!= "."){
        if(cod[14]!= undefined){
            document.getElementById('codigo').value=cod.slice(0,14)+".9."+cod[14]
        }
     }
   }
   
function sendForm(){
    document.getElementById('CEP').value = "";
    document.getElementById('CPF').value = "";
    document.getElementById('telefone').value = "";
    document.getElementById('CNPJ').value = "";
    document.getElementById('codigo').value = "";
    document.getElementById('name').value = "";
    document.getElementById('endereco').value = "";

    alert("Formulário enviado com sucesso!");
}