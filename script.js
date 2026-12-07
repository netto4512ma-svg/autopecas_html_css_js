
const products = [
  {name:"Pastilha de Freio Dianteira",cat:"Freios",price:129.90,icon:"🛞"},
  {name:"Filtro de Óleo Premium",cat:"Filtros",price:39.90,icon:"⚙️"},
  {name:"Amortecedor Dianteiro",cat:"Suspensão",price:349.90,icon:"🔩"},
  {name:"Vela de Ignição",cat:"Ignição",price:44.90,icon:"⚡"},
  {name:"Bateria Automotiva 60Ah",cat:"Baterias",price:489.90,icon:"🔋"},
  {name:"Óleo Motor 5W30",cat:"Lubrificantes",price:54.90,icon:"🛢️"},
  {name:"Correia Dentada",cat:"Correias",price:119.90,icon:"⭕"},
  {name:"Lâmpada LED Automotiva",cat:"Acessórios",price:79.90,icon:"💡"}
];
const categories = ["Freios","Filtros","Suspensão","Ignição","Baterias","Lubrificantes","Correias","Acessórios"];
let cart = Number(localStorage.getItem("cartCount") || 0);

const money = n => n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function renderProducts(list, target="products"){
  const el=document.getElementById(target);
  el.innerHTML=list.map((p,i)=>`
    <article class="product">
      <div class="product-img">${p.icon}</div>
      <small>${p.cat}</small>
      <h3>${p.name}</h3>
      <div class="price">${money(p.price)}</div>
      <button data-add="${i}">Adicionar ao carrinho</button>
    </article>`).join("");
}
function renderCategories(){
  document.getElementById("categories").innerHTML=categories.map((c,i)=>`
    <div class="category" data-category="${c}">
      <b>${String(i+1).padStart(2,"0")} · ${c}</b>
      <span>Ver produtos disponíveis →</span>
    </div>`).join("");
}
function addToCart(){cart++;localStorage.setItem("cartCount",cart);document.getElementById("cartCount").textContent=cart;showToast("Produto adicionado ao carrinho");}
function showToast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800);}
function search(value){
  const q=value.trim().toLowerCase();
  const list=q?products.filter(p=>(p.name+" "+p.cat).toLowerCase().includes(q)):products;
  renderProducts(list);
  document.getElementById("produtos").scrollIntoView({behavior:"smooth"});
}
renderCategories();renderProducts(products);renderProducts(products.slice(0,4),"offers");
document.getElementById("cartCount").textContent=cart;

document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]"); if(add){addToCart();return;}
  const cat=e.target.closest("[data-category]"); if(cat){search(cat.dataset.category);return;}
  const quick=e.target.closest("[data-search]"); if(quick){search(quick.dataset.search);return;}
});
document.getElementById("searchInput").addEventListener("input",e=>search(e.target.value));
document.getElementById("mobileSearch").addEventListener("input",e=>search(e.target.value));
document.getElementById("themeBtn").addEventListener("click",()=>{
  document.body.classList.toggle("light");
  localStorage.setItem("theme",document.body.classList.contains("light")?"light":"dark");
});
if(localStorage.getItem("theme")==="light")document.body.classList.add("light");

document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("mobileMenu").classList.toggle("open"));
document.getElementById("cartBtn").addEventListener("click",()=>{
  showToast(cart?`Seu carrinho tem ${cart} item(ns)`:"Seu carrinho está vazio");
});
