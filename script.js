function abrirWhatsApp(produto) {
    const numero = "5547992466763";

    const mensagem =
        `Olá! Tenho interesse no ${produto} da Nação Tech. Gostaria de receber mais informações.`;

    const link =
        `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");
}

