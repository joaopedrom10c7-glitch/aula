import * as fs from 'node:fs/promises'  

const caminho = './data.json'

async function lerBanco(){
    try{
        const dados = await fs.readFile(caminho, 'utf-8')
        return JSON.parse(dados)

             }catch(erro) {
                    return[]
             }
}

async function salvarBanco(lista) {
  const texto = JSON.stringify(lista,null,2)
  await fs.writeFile(caminho,texto)
}

async function inserirItem(nome, categoria,quantidade){
    const inventario = await lerBanco()
    const item = {
        id : Date.now(),
        nome,
        categoria,
        quantidade
    }
    inventario.push(item)
    await salvarBanco(inventario)
    console.log(`Item ${item} adicionando ao inventario`)
}
inserirItem('Armadura','rara', 2)
