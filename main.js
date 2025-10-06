 function somme(){
    let n1=document.getElementById("N1").value;
    let n2=document.getElementById("N2").value;
    let res=document.getElementById("resultat");
    res.innerHTML=parseFloat(n1)+parseFloat(n2);
   
}
function soustraction(){
    let n1=document.getElementById("N1").value;
    let n2=document.getElementById("N2").value;
    let res=document.getElementById("resultat");
    res.innerHTML=parseFloat(n1)-parseFloat(n2);
    
}
function division(){
    let n1=document.getElementById("N1").value;
    let n2=document.getElementById("N2").value;
    let res=document.getElementById("resultat");
    res.innerHTML=parseFloat(n1)/parseFloat(n2);
    
}
function multiplication(){
    let n1=document.getElementById("N1").value;
    let n2=document.getElementById("N2").value;
    let res=document.getElementById("resultat");
    res.innerHTML=parseFloat(n1)*parseFloat(n2);
    
}