# 🎮 Jogo Educativo – Alimentação Saudável

Este projeto é um **jogo educativo 2D para navegador**, voltado para **crianças**, com foco em **alimentação saudável**.

Ele foi desenvolvido para rodar diretamente no **browser (HTML5)**, podendo ser publicado em plataformas como **Vercel**, **Netlify** ou incorporado em um **site WordPress**.

---

## 🧠 Objetivo do projeto

* Ensinar crianças a diferenciar alimentos saudáveis e não saudáveis
* Interface simples, colorida e intuitiva
* Funcionar em **celular, tablet e computador**
* Servir como **base para vários outros jogos educativos** no futuro

---

## 🛠️ Tecnologias utilizadas

* **HTML5** – estrutura
* **CSS3** – estilos básicos
* **JavaScript (ES6)** – lógica
* **Phaser.js 3** – engine de jogos 2D

📌 **Não utiliza backend**
📌 **Não utiliza banco de dados**

---

## 📁 Estrutura de pastas

```
jogo-alimentacao/
 ├── index.html            # Arquivo principal do jogo
 ├── README.md             # Documentação do projeto
 ├── css/
 │   └── style.css         # Estilos globais
 ├── js/
 │   ├── game.js           # Configuração principal do Phaser
 │   ├── data/
 │   │   └── foods.js      # Dados dos alimentos (conteúdo educativo)
 │   └── scenes/
 │       ├── BootScene.js  # Carregamento de assets
 │       ├── GameScene.js  # Cena principal do jogo
 │       └── EndScene.js   # Tela final
 └── assets/
     └── images/           # Imagens dos alimentos
```

---

## ▶️ Como rodar o jogo localmente

### Opção 1 – Usando Node.js (recomendado)

```bash
npx serve .
```

Depois abra no navegador:

```
http://localhost:3000
```

---

### Opção 2 – Usando Python

```bash
python -m http.server
```

Depois abra:

```
http://localhost:8000
```

---

## 🌐 Publicar o jogo no Vercel (gratuito)

1. Criar conta em [https://vercel.com](https://vercel.com)
2. Subir este projeto para um repositório GitHub
3. Criar um novo projeto no Vercel
4. Selecionar o repositório
5. Framework: **Other**
6. Deploy

🔗 O Vercel irá gerar um link como:

```
https://jogo-alimentacao.vercel.app
```

---

## 🌍 Usar o jogo dentro do WordPress

Depois de publicado (ex: no Vercel), insira o jogo em uma página WordPress usando um bloco **HTML personalizado**:

```html
<iframe
  src="https://jogo-alimentacao.vercel.app"
  width="100%"
  height="650"
  style="border:none; overflow:hidden;">
</iframe>
```

---

## 🎮 Como o jogo funciona

* O jogo possui **10 rodadas**
* Em cada rodada:

  * Um alimento é exibido
  * A criança escolhe **PODE** ou **NÃO PODE**
  * O jogo responde com mensagem educativa
* Ao final, uma tela de conclusão é exibida

---

## 📦 Dados educativos (foods.js)

Os alimentos são definidos em um array simples:

```js
{
  id: 'apple',
  name: 'Maçã',
  image: 'apple.png',
  canEat: true,
  message: 'A maçã é saudável e cheia de vitaminas!'
}
```

👉 Para criar novos jogos ou temas, basta alterar esse arquivo.

---

