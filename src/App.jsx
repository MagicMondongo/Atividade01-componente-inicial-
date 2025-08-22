
import Produto from "./Produto";
import CartaoPessoa from "./CartaoPessoa";

export default function App() {
  return (
<div className="container">
  <h1>Componentes</h1>

  <div id="produto">
    <h2>Produtos</h2>
    <Produto nome="arroz" preco="10,00" />
    <Produto nome="carne" preco="20,00" />
    <Produto nome="Batata" preco="8,00" />
  </div>

  <div id="pessoas">
    <h2>Pessoas</h2>
    <CartaoPessoa nome="Bruna" idade={25} profissao="designer" />
    <CartaoPessoa nome="Luan" idade={30} profissao="pedreiro" />
    <CartaoPessoa nome="Nicole" idade={23} profissao="Influencer" />
  </div>
</div>
  )
   
  
}
