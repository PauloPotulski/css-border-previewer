document.addEventListener("DOMContentLoaded", async () => {

    // --- MAPEAMENTO DOS ELEMENTOS ---

    const boxPreview = document.getElementById('box-preview');
    const codeOutput = document.getElementById('code-output');
    const btnCopy = document.querySelector('.btn-copy');

    const tabCSS = document.getElementById('tab-css');
    const tabHTML = document.getElementById('tab-html');

    // Leitura de tamanhos do measures.txt
    const tamanhos = await lerTamanhos();

    async function lerTamanhos(){
        try{
            const response = await fetch("measures.txt");
            const text = await response.text();
            const listaTamanhos = text.split(/\r?\n/);       
            return listaTamanhos;
        }   
        catch(error){
            console.log("Um erro inesperado aconteceu: "+error);
            return [];
        } 
    }


    // Estado da Aplicação (Inicial)
    let modoAtual = 'css';

    // Objeto com todos os controles
    const controls = {
        tl: {
            slider: document.getElementById('tl-slider'),
            number: document.getElementById('tl-number'),
            select: document.getElementById('tl-select')
        },
        tr: {
            slider: document.getElementById('tr-slider'),
            number: document.getElementById('tr-number'),
            select: document.getElementById('tr-select')
        },
        bl: {
            slider: document.getElementById('bl-slider'),
            number: document.getElementById('bl-number'),
            select: document.getElementById('bl-select')
        },
        br: {
            slider: document.getElementById('br-slider'),
            number: document.getElementById('br-number'),
            select: document.getElementById('br-select')
        }
    };
    
    // -- Função que atribui os tamanhos para todos os selects --
    async function insereTamanhos(tamanhos){
        // Selects
        const tl_select = controls.tl.select;
        const tr_select = controls.tr.select;
        const bl_select = controls.bl.select;
        const br_select = controls.br.select;

        const listaSelects = [tl_select, tr_select, bl_select, br_select];

        listaSelects.forEach(select => {
            tamanhos.forEach(tamanho =>{
                let option = document.createElement('option');
                option.value = tamanho;
                option.text = tamanho;
                if(tamanho === 'px'){
                    option.selected = true;
                }
                select.appendChild(option);
            });
        });
    }
    await insereTamanhos(tamanhos);
    // --- FUNÇÃO DE ATUALIZAR A INTEFACE (HTML/CSS) ---
    function atualizarInterface() {
        // Ler valores atuais
        const tl = controls.tl.slider.value;
        const tr = controls.tr.slider.value;
        const br = controls.br.slider.value;
        const bl = controls.bl.slider.value;

        // Selects
        const tl_select = controls.tl.select.value;
        const tr_select = controls.tr.select.value;
        const bl_select = controls.bl.select.value;
        const br_select = controls.br.select.value;


        // Aplicar no Quadrado Visual
        boxPreview.style.borderTopLeftRadius = `${tl}${tl_select}`;
        boxPreview.style.borderTopRightRadius = `${tr}${tr_select}`;
        boxPreview.style.borderBottomRightRadius = `${br}${br_select}`;
        boxPreview.style.borderBottomLeftRadius = `${bl}${bl_select}`;

        // Atualizar o Texto do Código
        if (modoAtual === 'css') {
            // Monta o HTML e CSS com as cores
            codeOutput.innerHTML = `<span class="css_tag">.box {</span>
    <span class="prop">border-radius</span>: <span class="val">${tl}${tl_select} ${tr}${tr_select} ${br}${br_select} ${bl}${bl_select}</span>;
<span class="css_tag">}</span>`;
        } else {
            codeOutput.innerHTML = `<span class="html_tag_abertura_fechamento">&lt;</span><span class="html_tag">div</span> <span class="prop">class</span>=<span class="val">"box"</span><span class="html_tag_abertura_fechamento">&gt;</span><span class="html_tag_abertura_fechamento">&lt;/</span><span class="html_tag">div</span><span class="html_tag_abertura_fechamento">&gt;</span>`;
        }
    }

    // --- EVENTOS DE INPUT (SINCRONIA) ---
    for (let canto in controls) {
        const ctrl = controls[canto];

        // Quando o SLIDER muda
        ctrl.slider.addEventListener('input', () => {
            ctrl.number.value = ctrl.slider.value;
            atualizarInterface();
        });

        // Quando o NÚMERO muda
        ctrl.number.addEventListener('input', () => {
            ctrl.slider.value = ctrl.number.value;
            atualizarInterface();
        });

        // Quando o SELECT muda
        ctrl.select.addEventListener('change', () =>{
            atualizarInterface();
        });
    }

    // --- EVENTOS DE NAVEGAÇÃO (ABAS) ---
    function trocarAba(novaAba, novoModo) {
        tabCSS.classList.remove('active');
        tabHTML.classList.remove('active');

        novaAba.classList.add('active');

        modoAtual = novoModo;
        atualizarInterface();
    }

    tabCSS.addEventListener('click', () => trocarAba(tabCSS, 'css'));
    tabHTML.addEventListener('click', () => trocarAba(tabHTML, 'html'));

    // --- BOTÃO COPIAR ---
    btnCopy.addEventListener('click', () => {
        const texto = codeOutput.innerText;

        navigator.clipboard.writeText(texto).then(() => {
            const textoOriginal = btnCopy.innerText;
            btnCopy.innerText = "Copiado!";
            btnCopy.style.background = "#28a745";

            setTimeout(() => {
                btnCopy.innerText = "Copiar";
                btnCopy.style.background = "";
            }, 2000);
        });
    });

    // Inicializa
    atualizarInterface();
});