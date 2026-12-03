import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { FREE_SHIPPING_MIN, SHIPPING_FAR, SHIPPING_NEAR, usd } from "@/data/frames";

export const metadata: Metadata = { title: "Términos y Condiciones | GuanacoPet AI" };

export default function Terminos() {
  return (
    <LegalPage title="Términos y Condiciones">
      <p>
        Al usar GuanacoPet AI aceptás estos términos. GuanacoPet AI ofrece transformaciones de fotos de mascotas con
        inteligencia artificial y la venta de impresiones y cuadros personalizados en El Salvador.
      </p>

      <h2>1. El servicio</h2>
      <p>
        La transformación con IA es gratuita y está sujeta a límites de uso, que podemos ajustar para evitar abusos. Se
        cobra únicamente la impresión, el enmarcado y el envío que pidás.
      </p>

      <h2>2. Tus fotos</h2>
      <ul>
        <li>La foto que subís sigue siendo tuya.</li>
        <li>Declarás que tenés derecho a usarla y que no infringe derechos de otras personas.</li>
        <li>Nos autorizás a procesarla solo para generar la imagen y producir tu pedido.</li>
        <li>No subás fotos de personas, de menores, ni contenido ofensivo o ilegal.</li>
        <li>Podés usar la imagen generada para fines personales, en la medida en que la ley y los proveedores de IA lo permitan.</li>
        <li>No publicaremos tu imagen como publicidad sin tu permiso.</li>
      </ul>

      <h2>3. Naturaleza artística de la IA</h2>
      <p>
        Cada imagen es una interpretación artística generada automáticamente. Puede haber diferencias en rasgos, colores,
        proporciones o detalles respecto a tu mascota, y no se garantiza un resultado idéntico entre intentos. Revisá la
        imagen antes de pedir tu cuadro. Los colores impresos pueden variar ligeramente respecto a la pantalla.
      </p>

      <h2>4. Precios y pagos</h2>
      <p>
        Los precios se muestran en dólares de los Estados Unidos (USD). La pantalla de pago del sitio es actualmente una
        simulación: no realiza cobros ni pide datos de tarjeta. El pedido, la forma de pago y el monto final se confirman
        por WhatsApp. Tu pedido queda en firme cuando lo confirmamos por ese medio.
      </p>

      <h2>5. Envíos nacionales</h2>
      <ul>
        <li>Enviamos dentro de El Salvador.</li>
        <li>San Salvador y La Libertad: {usd(SHIPPING_NEAR)}. Resto del país: {usd(SHIPPING_FAR)}. Gratis desde {usd(FREE_SHIPPING_MIN)} en productos.</li>
        <li>Tiempo estimado: de 3 a 7 días hábiles desde la confirmación del pedido y del pago. Te avisaremos si hay atrasos.</li>
        <li>Es tu responsabilidad dar una dirección y un teléfono correctos.</li>
      </ul>

      <h2>6. Garantía, cambios y devoluciones</h2>
      <ul>
        <li>Si tu cuadro llega dañado, con defectos de impresión o de enmarcado, o distinto a lo pedido, lo reponemos sin costo o te devolvemos lo pagado, según prefirás.</li>
        <li>Avisanos por WhatsApp, de preferencia dentro de los 7 días de recibido, con fotos del producto y del empaque.</li>
        <li>Por ser productos personalizados, no aceptamos devoluciones por cambio de opinión ni por el estilo de la imagen que ya aprobaste.</li>
      </ul>
      <p>
        Nada en estos términos limita los derechos que te reconoce la Ley de Protección al Consumidor de El Salvador. También
        podés acudir a la Defensoría del Consumidor.
      </p>

      <h2>7. Ley aplicable y cambios</h2>
      <p>
        Estos términos se rigen por las leyes de la República de El Salvador, incluida la Ley de Comercio Electrónico. Podemos
        actualizarlos; a cada pedido se le aplica la versión vigente cuando se hizo.
      </p>
      <p>
        Consultá también la <Link href="/privacidad">Política de Privacidad</Link>. Para soporte usá el enlace de WhatsApp al
        pie de la página.
      </p>
    </LegalPage>
  );
}
