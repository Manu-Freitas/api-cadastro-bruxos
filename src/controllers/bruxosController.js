import bruxos from "../models/dados.js";

const getAllBruxos = (req, res) => {
    const { id, nome, casa, ano, varinha, mascote, patrono, especialidade } = req.query;
    let resultado = bruxos;

    if(nome) {
        resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()))
    }

    if(id) {
        resultado = resultado.filter(b => b.id === parseInt(id))
    }

    if(casa) {
        resultado = resultado.filter(b => b.casa.toLowerCase().includes(casa.toLowerCase()))
    }

    if(ano) {
        resultado = resultado.filter(b => b.ano === parseInt(ano))
    }

    if(varinha) {
        resultado = resultado.filter(b => b.varinha.toLowerCase().includes(varinha.toLowerCase()))
    }

    if(mascote) {
        resultado = resultado.filter(b => b.mascote.toLowerCase().includes(mascote.toLowerCase()))
    }

    if(patrono) {
        resultado = resultado.filter(b => b.patrono.toLowerCase().includes(patrono.toLowerCase()))
    }

    if(especialidade) {
        resultado = resultado.filter(b => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()))
    }
    
    res.status(200).json({
        message: "Bruxos encontrados com sucesso!",
        total: resultado.length,
        bruxos: resultado
    });
};

const getBruxosByld = (req, res) => {
    const { id } = req.params;
    const bruxo = bruxos.find(b => b.id === parseInt(id));

    if(!bruxo) {
        return res.status(404).json({
            message: "Nenhum bruxo foi encontrado!"
        });
    }
    
    res.status(200).json(bruxo);
};

const createBruxos = (req, res) => {
    const { nome, casa, ano, varinha, mascote, patrono, especialidade } = req.body;
    const nomeExistente = bruxos.find(b => b.nome.toLowerCase() === nome.toLowerCase());

    if (!nome || !casa || !ano) {
        return res.status(400).json({
            success: false,
            message: "Feitiço mal executado!"
        });
    }
    
    if (nomeExistente) {
        return res.status(409).json({
            success: false,
            message: "Bruxo já existente!"
        });
    }

    const novoBruxo = {
        id: bruxos.length + 1,
        nome, 
        casa, 
        ano, 
        varinha, 
        mascote, 
        patrono, 
        especialidade
    };

    bruxos.push(novobruxo);
    return res.status(201).json({
        success: true,
        message: "Novo bruxo matriculado com sucesso!",
        bruxo: novobruxo
    });
};

const deleteBruxos = (req, res) => {
    const id = parseInt(req.params.id);

    if(isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O ID está inválido"
        });
    }

    const bruxoParaRemover = bruxos.find(b => b.id === id);

    if(!bruxoParaRemover) {
        return res.status(404).json({
            success: false,
            message:`O Bruxo com o ID ${id} não existe`
        });
    }

    const bruxosFiltrados = bruxos.filter(b => b.id !== id);
    bruxos.splice(0, bruxos.length, ...bruxosFiltrados);


    res.status(200).json({
        success: true,
        message: "Bruxo expulso de Hogwarts!"
    })
};

const updateBruxos = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, casa, ano, varinha, mascote, patrono, especialidade } = req.query;

    if(isNaN(id)){
        return res.status(400).json({
            success: false,
            message: "O id deve ser um número válido!"
        })
    };

    const bruxoExiste = bruxos.find(b => b.id === id);
    if(!bruxoExiste){
        return res.status(404).json({
            success: false,
            message: "Esse bruxo não foi encontrado!"
        })
    };

    const bruxosAtualizados = bruxos.map(b => 
        b.id === id ? {
            ...b,
            ...(nome && { nome }),
            ...(casa && { casa }),
            ...(ano && { ano: parseInt(ano) }), 
            ...(varinha && { varinha }),
            ...(mascote && { mascote }),
            ...(patrono && { patrono }),
            ...(especialidade && { especialidade })
        } : b
    );

    bruxos.splice(0, bruxos.length, ...bruxosAtualizados);
    const bruxoEditado = bruxos.find(b => b.id === id);

    res.status(200).json({
        success: true,
        message: "Bruxo atualizado com sucesso!",
        bruxos: bruxoEditado
    })
};

export { getAllBruxos, getBruxosByld, createBruxos, deleteBruxos, updateBruxos };

