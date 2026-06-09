import Image from "next/image";
import { BookingForm } from "./components/BookingForm";
import { RevealProvider } from "./components/RevealProvider";

export default function Home() {
  return (
    <>
      <RevealProvider />
      <a className="skip-nav" href="#main">
        跳到主要内容
      </a>

      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#" aria-label="毛茸间首页">
            <span className="brand-mark" aria-hidden="true">
              沐
            </span>
            <span>毛茸间 Pet Wash</span>
          </a>
          <div className="nav-links">
            <a href="#services">服务</a>
            <a href="#process">流程</a>
            <a href="#studio">门店</a>
            <a href="#booking" className="button">
              预约洗护
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-grid">
              <div>
                <p className="eyebrow">猫犬洗护 · 造型修剪 · 皮毛养护</p>
                <h1 id="hero-title">把洗澡变成一次放松。</h1>
                <p className="hero-copy">
                  毛茸间为怕水、敏感、第一次到店的宠物设计了低压力洗护流程。
                  从入店安抚到吹干梳理，每一步都可见、可问、可调整。
                </p>
                <div className="hero-actions">
                  <a className="button" href="#booking">
                    今天预约
                  </a>
                  <a className="button secondary" href="#services">
                    查看套餐
                  </a>
                </div>
                <div className="hero-note" aria-label="门店数据">
                  <div className="note">
                    <strong>45min</strong>
                    <span>小型犬基础洗护起</span>
                  </div>
                  <div className="note">
                    <strong>1对1</strong>
                    <span>独立洗护台服务</span>
                  </div>
                  <div className="note">
                    <strong>可视</strong>
                    <span>开放式护理区</span>
                  </div>
                </div>
              </div>

              <div className="hero-media reveal">
                <figure className="hero-photo">
                  <Image
                    src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=85"
                    alt="干净明亮的宠物洗护空间里，一只小狗正在享受护理"
                    fill
                    priority
                    sizes="(max-width: 880px) 100vw, 54vw"
                  />
                </figure>
                <aside className="service-ticket" aria-label="今日推荐">
                  <div className="ticket-top">
                    <span>今日推荐</span>
                    <span>10:00-20:00</span>
                  </div>
                  <p className="ticket-title">换季深层去浮毛护理</p>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="services-title">
          <div className="section-inner">
            <div className="section-heading reveal">
              <h2 id="services-title">按毛孩子的状态选择服务。</h2>
              <p>
                价格透明，到店先做皮毛检查；如需特殊药浴、开结或行为安抚，会先沟通再开始。
              </p>
            </div>

            <div className="services">
              <article className="service-card reveal">
                <div>
                  <h3>清爽基础洗护</h3>
                  <p>适合日常清洁、运动后护理和短毛犬猫。</p>
                  <ul>
                    <li>温和沐浴与护毛</li>
                    <li>耳眼清洁、指甲修整</li>
                    <li>基础梳理与吹干</li>
                  </ul>
                </div>
                <div className="price">
                  ¥88 <span>起</span>
                </div>
              </article>

              <article className="service-card featured reveal">
                <div>
                  <h3>精致造型洗剪</h3>
                  <p>适合泰迪、比熊、雪纳瑞等需要定期修型的宠物。</p>
                  <ul>
                    <li>基础洗护全套</li>
                    <li>脸部、脚部、身体造型</li>
                    <li>造型师完成后复查</li>
                  </ul>
                </div>
                <div className="price">
                  ¥168 <span>起</span>
                </div>
              </article>

              <article className="service-card reveal">
                <div>
                  <h3>敏感皮毛养护</h3>
                  <p>适合换季掉毛、干燥、易打结或皮肤敏感的宠物。</p>
                  <ul>
                    <li>皮毛状态记录</li>
                    <li>低刺激洗护方案</li>
                    <li>深层梳理与居家建议</li>
                  </ul>
                </div>
                <div className="price">
                  ¥128 <span>起</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="process" id="process" aria-labelledby="process-title">
          <div className="section-inner">
            <div className="section-heading reveal">
              <h2 id="process-title">每一步都慢一点，宠物会舒服很多。</h2>
              <p>
                我们把洗护拆成可控的小步骤，减少噪音、突然触碰和等待焦虑。
              </p>
            </div>
            <div className="process-grid">
              <article className="process-step reveal">
                <span className="step-number">01</span>
                <h3>入店观察</h3>
                <p>先了解年龄、性格、过往洗澡反应和皮毛状态。</p>
              </article>
              <article className="process-step reveal">
                <span className="step-number">02</span>
                <h3>低压清洁</h3>
                <p>水温、风力和触碰节奏会根据宠物反应实时调整。</p>
              </article>
              <article className="process-step reveal">
                <span className="step-number">03</span>
                <h3>吹干梳理</h3>
                <p>分区吹干，重点处理底毛、脚垫和耳后易潮部位。</p>
              </article>
              <article className="process-step reveal">
                <span className="step-number">04</span>
                <h3>交付说明</h3>
                <p>告诉你今天发现的问题、后续护理建议和下次周期。</p>
              </article>
            </div>
          </div>
        </section>

        <section id="studio" aria-labelledby="studio-title">
          <div className="section-inner">
            <div className="section-heading reveal">
              <h2 id="studio-title">小而干净的护理空间。</h2>
              <p>
                不追求排队翻台。我们更在意每只宠物洗完以后愿不愿意再来。
              </p>
            </div>
            <div className="studio-grid">
              <div className="studio-image reveal">
                <Image
                  src="https://images.unsplash.com/photo-1601758063541-d2f50b4aafb2?auto=format&fit=crop&w=1100&q=85"
                  alt="明亮温暖的宠物护理空间"
                  fill
                  sizes="(max-width: 880px) 100vw, 40vw"
                />
              </div>
              <div className="studio-list" aria-label="门店亮点">
                <article className="studio-item reveal">
                  <b>环境</b>
                  <div>
                    <h3>独立洗护台</h3>
                    <p>
                      猫犬错峰预约，护理区每日消毒，降低交叉接触和等待压力。
                    </p>
                  </div>
                </article>
                <article className="studio-item reveal">
                  <b>护理</b>
                  <div>
                    <h3>用品可追溯</h3>
                    <p>
                      洗护产品按皮毛状态选择，不默认使用强香精或高刺激方案。
                    </p>
                  </div>
                </article>
                <article className="studio-item reveal">
                  <b>沟通</b>
                  <div>
                    <h3>过程可视</h3>
                    <p>
                      开放式护理区，主人可等待查看；特殊情况会暂停并及时确认。
                    </p>
                  </div>
                </article>
                <article className="studio-item reveal">
                  <b>记录</b>
                  <div>
                    <h3>专属护理档案</h3>
                    <p>
                      记录体重、毛量、敏感点和常用造型，下次到店更省心。
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="reviews-title">
          <div className="section-inner">
            <div className="section-heading reveal">
              <h2 id="reviews-title">主人放心，毛孩子也放松。</h2>
              <p>
                我们收到最多的评价不是“洗得快”，而是“它这次没有那么紧张”。
              </p>
            </div>
            <div className="reviews">
              <article className="review reveal">
                <blockquote>
                  “我家狗以前吹风会发抖，这次店员一直在降风力、分段休息，回家以后状态很好。”
                </blockquote>
                <cite>刘女士 · 柯基「年糕」</cite>
              </article>
              <article className="review small reveal">
                <blockquote>
                  “价格会提前说清楚，打结位置也拍照说明，挺踏实。”
                </blockquote>
                <cite>陈先生 · 布偶猫「云朵」</cite>
              </article>
            </div>
          </div>
        </section>

        <section className="booking" id="booking" aria-labelledby="booking-title">
          <div className="section-inner booking-shell">
            <div className="booking-copy reveal">
              <p className="eyebrow">预约前可先咨询</p>
              <h2 id="booking-title">告诉我们它的名字和小脾气。</h2>
              <p>
                提交后 30 分钟内回复可约时间。第一次到店建议预留 10 分钟熟悉环境，不着急开始。
              </p>
              <div className="hours" aria-label="营业信息">
                <div>
                  <span>营业时间</span>
                  <strong>周二至周日 10:00-20:00</strong>
                </div>
                <div>
                  <span>门店地址</span>
                  <strong>春和路 18 号 1F</strong>
                </div>
                <div>
                  <span>联系电话</span>
                  <strong>021-8800-6620</strong>
                </div>
              </div>
            </div>

            <div className="form-panel reveal">
              <BookingForm />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>© 2026 毛茸间 Pet Wash</span>
          <span>温和洗护 · 透明沟通 · 预约优先</span>
        </div>
      </footer>
    </>
  );
}
