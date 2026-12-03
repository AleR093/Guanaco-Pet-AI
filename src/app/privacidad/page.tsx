import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Política de Privacidad | GuanacoPet AI" };

export default function Privacidad() {
  return (
    <LegalPage title="Política de Privacidad">
      <p>Esta política explica qué datos trata GuanacoPet AI, para qué y cuáles son tus derechos.</p>

      <h2>1. Datos que tratamos</h2>
      <ul>
        <li><strong>La foto de tu mascota.</strong> La detección del animal se hace en tu navegador. Al transformar, una copia reducida se envía a nuestro servidor y a Fal.ai, nuestro proveedor de IA. Nuestro servidor no guarda la foto original.</li>
        <li><strong>La imagen generada.</strong> Se guarda en Supabase, en un enlace público y difícil de adivinar: cualquier persona que tenga el enlace puede verla.</li>
        <li><strong>Datos del pedido</strong> (nombre, teléfono, departamento, municipio, dirección y referencia). Se usan para armar el mensaje de WhatsApp que vos enviás; el sitio no los guarda en una base de datos.</li>
        <li><strong>Tu dirección IP,</strong> usada temporalmente en memoria para limitar abusos. Nuestro proveedor de alojamiento puede mantener registros técnicos.</li>
      </ul>

      <h2>2. Almacenamiento local y cookies</h2>
      <p>
        Usamos el almacenamiento local (localStorage) de tu navegador para recordar tus tokens disponibles y si aceptaste este
        aviso. No usamos cookies publicitarias. Podés borrar estos datos desde la configuración de tu navegador.
      </p>

      <h2>3. Para qué usamos tus datos</h2>
      <p>Para generar tu imagen, producir y entregar tu pedido, darte soporte y proteger el servicio. No vendemos tus datos.</p>

      <h2>4. Terceros</h2>
      <p>
        Compartimos lo necesario con Fal.ai (generación de imágenes), Supabase (almacenamiento), el proveedor de alojamiento,
        WhatsApp (comunicación del pedido) y quien haga la entrega. Algunos procesan datos fuera de El Salvador y aplican sus
        propias políticas. Tu navegador también descarga el modelo de detección desde servidores externos.
      </p>

      <h2>5. Conservación</h2>
      <p>
        Conservamos las imágenes generadas y las conversaciones de pedidos mientras sean necesarias para atenderte o cumplir
        obligaciones legales. Podés pedir que borremos tu imagen en cualquier momento.
      </p>

      <h2>6. Tus derechos</h2>
      <p>
        Conforme a la Ley para la Protección de Datos Personales de El Salvador, podés solicitar acceso, rectificación,
        cancelación u oposición sobre tus datos, entre otros derechos que la ley reconoce. Escribinos por el enlace de soporte
        de WhatsApp al pie de la página, indicando el enlace de tu imagen si querés que la borremos.
      </p>

      <h2>7. Cambios</h2>
      <p>
        Publicaremos aquí cualquier cambio. Consultá también los <Link href="/terminos">Términos y Condiciones</Link>.
      </p>
    </LegalPage>
  );
}
