let participantes = [];
let listaAmigo = document.getElementById('lista-amigos');
let listaSorteio = document.querySelector('.prizeDraw__container');

function adicionar() {
    // pegar conteudo digitado pelo usuario
    let amigo = document.getElementById('nome-amigo');

    // adicionar conteudo a uma lista
    if (participantes.includes(amigo.value)) {
        alert(`Opa! o amigo ${amigo.value}, já foi adicionado anteriormente. Adicione um amigo novo!`);
    } else if (amigo.value == '' ){
        alert('Opa! Seu amigo precisa de um nome.')
    }
     else {
        participantes.push(amigo.value);
    }

    // imprimir conteudo da lista no campo amigos incluidos
    listaAmigo.innerText = participantes;
    amigo.value = "";
}

function sortear() {
    if (participantes.length <= 3) {
        alert('Opa! Esse resultado parece meio obvio, não? Adicione pelo menos 4 amigos!');
        return
    }
        listaSorteio.textContent = '';
        embaralhar(participantes);
        
        for (let i = 0; i < participantes.length; i++) {
            if (i == participantes.length - 1) {
            let novoSorteio = document.createElement('p');
            novoSorteio.textContent = `${participantes[i]} --> ${participantes[0]}`;
            listaSorteio.appendChild(novoSorteio);
        } else {
            let novoSorteio = document.createElement('p');
            novoSorteio.textContent = `${participantes[i]} --> ${participantes[i + 1]}`;
            listaSorteio.appendChild(novoSorteio);
        }

    }

}

function embaralhar(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function reiniciar() {
    // zerar lista
    participantes = [];
    // limpar campos amigos incluidos e sorteio
    listaSorteio.textContent = '';    
    listaAmigo.textContent = '';    
}

