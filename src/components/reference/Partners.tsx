import Image from "next/image";
import styles from "./Partners.module.css";

const projectBrands = [
  { name: "NVIDIA", file: "nvidia.svg", width: 132, height: 24 },
  { name: "Commvault", file: "commvault.svg", width: 154, height: 30 },
  { name: "NX EDU", file: "nx-edu.png", width: 132, height: 31 },
  { name: "HPE", file: "hpe.svg", width: 96, height: 27, size: styles.compact },
  { name: "MSI", file: "msi.svg", width: 92, height: 27, size: styles.compact },
  { name: "Bhakti Solusindo", file: "bhakti-solusindo.svg", width: 66, height: 40, size: styles.tall },
  { name: "Mitra Integrasi Informatika", file: "mii.png", width: 120, height: 90, size: styles.mii },
];

export function Partners() {
  return (
    <section id="partners" aria-labelledby="partners-title projects-used-title" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.partner}>
          <h2 id="partners-title" className={styles.label}>Partners</h2>
          <a href="https://kimcommunication.com/" className={styles.partnerLink}>
            <Image src="/partners/kim-communication.jpg" width={182} height={128} alt="KIM Communication" unoptimized />
          </a>
        </div>
        <div className={styles.projects}>
          <h2 id="projects-used-title" className={styles.label}>Used in Projects</h2>
          <ul className={styles.brands} role="list">
            {projectBrands.map(({ name, file, width, height, size }) => (
              <li key={file} className={size}>
                <Image src={`/partners/${file}`} width={width} height={height} alt={name} title={name} unoptimized />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
