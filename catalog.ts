// Edite o número do WhatsApp aqui (DDI + DDD + número, só dígitos)
export const WHATSAPP_NUMBER = "5521966916498";
export const STORE_NAME = "Rei do Saara";

// Para trocar uma foto: substitua o arquivo em src/assets (mesmo nome) ou altere o import.
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";

export type Category = "Conjuntos" | "Biquínis" | "Moda Praia";
export interface Product {
  id: number; name: string; category: Category; tag: string; price: string;
  summary: string; description: string; image: string;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: "Conjunto Lobacai Brasil", category: "Conjuntos", tag: "Destaque", price: "R$ 119,90", summary: "Camisa amarela temática, biquíni amarelo com verde e leque.", description: "Conjunto temático vibrante com camisa amarela, biquíni verde e amarelo e leque para aproveitar o dia com destaque.", image: p1 },
  { id: 2, name: "Biquíni Dusty Rose Comfort", category: "Biquínis", tag: "Mais pedido", price: "R$ 89,90", summary: "Tom rosé elegante com amarração frontal e ótimo caimento.", description: "Biquíni em tom rosé com amarração frontal e modelagem confortável, ideal para praia, piscina e resort.", image: p2 },
  { id: 3, name: "Conjunto Tropical Saara & Quimono", category: "Moda Praia", tag: "Novidade", price: "R$ 149,90", summary: "Estampa tropical com quimono leve e visual de verão marcante.", description: "Conjunto estampado com quimono fluido e opções de moda praia em vermelho e branco para composições completas.", image: p3 },
  { id: 4, name: "Conjunto Resort Folhagem", category: "Conjuntos", tag: "Verão 2026", price: "R$ 129,90", summary: "Conjunto verde com folhagem tropical, fresco e versátil.", description: "Conjunto de verão em tom verde com estampa de folhagem, tecido leve e caimento solto para dias de sol.", image: p4 },
];

export const COLLECTION = [
  { title: "Linha Tropical", text: "Estampas vibrantes e quimonos fluidos.", productId: 3 },
  { title: "Linha Beachwear", text: "Biquínis com caimento impecável.", productId: 2 },
  { title: "Linha Resort", text: "Conjuntos leves para dias de sol.", productId: 4 },
  { title: "Compra Rápida", text: "O favorito da vitrine, pronto para pedir.", productId: 1 },
];

export function whatsappLink(p?: Product, size?: string) {
  const msg = p
    ? `Olá, ${STORE_NAME}! Quero fazer um pedido:\n\n• Peça: ${p.name}\n• Preço: ${p.price}\n• Tamanho: ${size ?? "M"}\n\nPode confirmar a disponibilidade?`
    : `Olá, ${STORE_NAME}! Gostaria de atendimento sobre a Coleção Verão 2026.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
