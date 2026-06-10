# 💱 Conversor de Moedas

## 📋 Descrição do Projeto

O Conversor de Moedas é uma aplicação desenvolvida em React Native utilizando Expo, com o objetivo de permitir a conversão de valores entre diferentes moedas de forma simples e intuitiva.

O sistema realiza conversões entre Real (BRL), Dólar Americano (USD) e Euro (EUR), oferecendo recursos adicionais para melhorar a experiência do usuário, como histórico de conversões, favoritos e comparação rápida entre moedas.

---

# 🎯 Objetivo

Desenvolver uma aplicação mobile/web capaz de realizar conversões monetárias entre diferentes moedas, aplicando conceitos de desenvolvimento com React Native, gerenciamento de estados e componentes visuais.

---

# 🛠 Tecnologias Utilizadas

* React Native
* Expo
* JavaScript
* React Hooks (useState)
* Expo Web
* Picker (@react-native-picker/picker)

---

# 📌 Escopo do Projeto

O sistema deve permitir que o usuário:

* Informar um valor monetário.
* Selecionar a moeda de origem.
* Selecionar a moeda de destino.
* Realizar a conversão entre moedas.
* Visualizar o resultado da conversão.
* Limpar os dados informados.
* Consultar o histórico de conversões realizadas.
* Salvar conversões favoritas.
* Reutilizar conversões favoritas.
* Comparar o valor informado com outras moedas disponíveis.
* Inverter rapidamente as moedas selecionadas.

---

# ✅ Requisitos Funcionais

## RF01 – Inserir Valor

O sistema deve permitir que o usuário informe um valor numérico para conversão.

### Critérios de Aceite

* Permitir apenas números.
* Exibir mensagem de erro caso o valor seja inválido.

---

## RF02 – Selecionar Moeda de Origem

O sistema deve permitir a seleção da moeda de origem.

### Critérios de Aceite

* Disponibilizar BRL, USD e EUR.
* Permitir apenas uma opção por vez.

---

## RF03 – Selecionar Moeda de Destino

O sistema deve permitir a seleção da moeda de destino.

### Critérios de Aceite

* Disponibilizar BRL, USD e EUR.
* Permitir apenas uma opção por vez.

---

## RF04 – Realizar Conversão

O sistema deve calcular o valor convertido de acordo com as moedas selecionadas.

### Critérios de Aceite

* Exibir o resultado da conversão.
* Atualizar os dados sempre que uma nova conversão for realizada.

---

## RF05 – Limpar Dados

O sistema deve permitir limpar os campos preenchidos.

### Critérios de Aceite

* Limpar valor digitado.
* Limpar resultado exibido.

---

## RF06 – Histórico de Conversões

O sistema deve armazenar as últimas conversões realizadas.

### Critérios de Aceite

* Exibir as últimas conversões.
* Atualizar automaticamente após cada conversão.

---

## RF07 – Favoritos

O sistema deve permitir salvar combinações de moedas favoritas.

### Critérios de Aceite

* Salvar uma combinação de moedas.
* Permitir reutilizar um favorito com um clique.

---

## RF08 – Comparação Rápida

O sistema deve exibir o valor convertido para outras moedas disponíveis.

### Critérios de Aceite

* Mostrar resultados em moedas diferentes da selecionada.
* Atualizar após cada conversão.

---

## RF09 – Inverter Moedas

O sistema deve permitir inverter as moedas de origem e destino.

### Critérios de Aceite

* Trocar automaticamente as moedas selecionadas.
* Manter o valor informado.

---

# 🔒 Requisitos Não Funcionais

## RNF01 – Usabilidade

A interface deve ser simples e intuitiva.

## RNF02 – Desempenho

As conversões devem ocorrer instantaneamente após a solicitação do usuário.

## RNF03 – Compatibilidade

O sistema deve funcionar em:

* Navegadores Web
* Android
* iOS

## RNF04 – Responsividade

A interface deve se adaptar a diferentes tamanhos de tela.

---

# 🚀 Como Executar o Projeto

Instalar dependências:

```bash
npm install
```

Instalar o componente Picker:

```bash
npm install @react-native-picker/picker
```

Executar o projeto:

```bash
npx expo start
```

Executar na Web:

```bash
npx expo start --web
```

---

# 👨‍💻 Autor

Leonardo Gottardo
RA: 60002564
PROVA SEGUNDO BIMESTRE
