import { decapsulate } from 'node:crypto'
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
async function deletarItem(id) {
    const inventario = await lerBanco()
    const novoInventario = []
    let indice = -1
    for( let i = 0; i < inventario.length; i++){
        inventario[i].id
        if(inventario[i].id === id){
            indice = i
               
        }
    }
    if(indice != -1){
        for(let e = 0; e < inventario.length; e++){
            if(e != indice){
                novoInventario.push(inventario[e])
            }
        }
        await salvarBanco(novoInventario)
    }else{
        console.log("id não encontrado")
    }

}
let 
 async function updateItem(id, nome, categoria,quantidade ) {
    const inventario = await lerBanco()
   
    for( let i = 0; i < inventario.length; i++){
        if(inventario[i].id === id){
           invetario[i].nome = nome 
            inventario[i].
           
        }}}
        updateItem( 1773500223824)