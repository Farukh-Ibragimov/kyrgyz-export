import styles from './RexInfo.module.scss';
import { links, materials } from '../data/data';
import { Typography } from '@shared/ui';
import { Container } from '@shared/ui/container/view/Container';
import { FC } from 'react';
import { IconDocument } from '@shared/assets/icons/Icons';
import classNames from 'classnames';
import MainVideoDemo from '@shared/assets/videos/demo-video.mp4';

export const RexInfo: FC = () => {
  return (
    <section className={styles.infoBlock}>
      <Container className={styles.container}>
        <div className={styles.videoAdaptiveMobileBlock}>
          <Typography variant='section'>Видеоматериалы</Typography>
          <div className={styles.videoAdapt}>
            <video
              controls
              controlsList='nodownload'
              autoPlay
              muted
              loop
              playsInline
              poster='/images/video-poster.jpg'
            >
              <source src={MainVideoDemo} type='video/mp4' />
              Ваш браузер не поддерживает видео
            </video>
          </div>
        </div>
        <div className={classNames(styles.textBlock, styles.shadow)}>
          <Typography variant='h6'>Общая информация о REX</Typography>
          <Typography className={styles.shortDesc} variant='body' weight='regular'>
            Здесь размещена развернутая информация о финансовых инструментах: описание программ,
            инструкции, полезные советы и рекомендации экспертов. Тексты обновляются регулярно,
            чтобы вы всегда были в курсе последних изменений. Основное описание (до 5000 символов).
          </Typography>
          <Typography variant='body' weight='regular'>
            Lorem ipsum dolor sit amet consectetur. Tincidunt enim non id hendrerit pulvinar sed.
            Cursus elementum tempus porta tincidunt. Lacus sit aliquam enim velit proin elementum
            blandit. Facilisis rhoncus aenean ipsum leo duis nullam nisi. Metus et augue non
            volutpat sit. Ornare tellus arcu sit adipiscing pharetra elit. Nec condimentum accumsan
            fermentum volutpat. Erat justo sagittis volutpat vulputate ut quisque id. Vitae sed
            tempus faucibus in mauris libero proin massa ullamcorper. Quam tristique non dolor
            faucibus nisi vel tristique et nibh. Quis in arcu ornare lacus quam. Tortor tellus id
            sit dignissim sagittis odio tortor scelerisque convallis. Aliquet aliquam fermentum leo
            sed duis tristique tempor. Eget in mattis nibh felis eu turpis orci elementum nascetur.
            Id placerat malesuada ullamcorper tempus id nunc bibendum sollicitudin congue. Vel nulla
            blandit sed est enim. Eu odio diam suscipit enim suspendisse nec mattis enim duis.
            Consectetur in phasellus nullam vitae faucibus vitae. Tellus orci elit quam elit cras
            aenean turpis vestibulum metus. Massa cras risus amet congue non consectetur augue.
            Mauris fames pellentesque amet convallis. Eget ultrices tortor augue rhoncus. Mattis est
            massa accumsan adipiscing ac. Quis egestas elementum tincidunt sed. Sit tristique eu
            ipsum risus ullamcorper diam facilisis ante. Consequat massa nunc quis pretium maecenas
            dui eget id massa. Commodo donec sit faucibus maecenas adipiscing mauris sem egestas
            pharetra. Mauris volutpat lacinia erat nunc pellentesque adipiscing neque. Ac ultrices
            cras amet penatibus sit et aliquam. Vulputate velit nec gravida velit aenean mattis
            dictumst neque. Id aliquet amet tincidunt varius ultrices quis ullamcorper dictum sit.
            Ipsum tellus consectetur leo purus etiam diam sit. Vestibulum rhoncus rutrum sit ut
            pellentesque adipiscing eu. Ac ultrices cras amet penatibus sit et aliquam. Vulputate
            velit nec gravida velit aenean mattis dictumst neque. Id aliquet amet tincidunt varius
            ultrices quis ullamcorper dictum sit. Ipsum tellus consectetur leo purus etiam diam sit.
            Vestibulum rhoncus rutrum sit ut pellentesque adipiscing eu. Ac ultrices cras amet
            penatibus sit et aliquam. Vulputate velit nec gravida velit aenean mattis dictumst
            neque.
          </Typography>
        </div>
        <div className={styles.side}>
          <div className={classNames(styles.vidBlock, styles.shadow)}>
            <Typography variant='section'>Видеоматериалы</Typography>
            <div className={styles.video}>
              <video
                controls
                controlsList='nodownload'
                autoPlay
                muted
                loop
                playsInline
                poster='/images/video-poster.jpg'
              >
                <source src={MainVideoDemo} type='video/mp4' />
                Ваш браузер не поддерживает видео
              </video>
            </div>
          </div>
          <div className={styles.shadow}>
            <Typography variant='section'>Информационные материалы</Typography>
            <ul>
              {materials.map((item, index) => (
                <li key={index}>
                  <IconDocument color='currentColor' />
                  <Typography variant='microBody' className={styles.label}>
                    {item}
                  </Typography>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.shadow}>
            <Typography variant='section'>Полезные ссылки</Typography>
            <ul>
              {links.map((item, index) => (
                <li key={index}>
                  <IconDocument color='currentColor' />
                  <Typography variant='microBody' className={styles.label}>
                    {item}
                  </Typography>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};
