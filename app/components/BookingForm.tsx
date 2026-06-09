"use client";

import { FormEvent, useState } from "react";

export function BookingForm() {
  const [message, setMessage] = useState(
    "当前为静态演示页，提交后会在页面内显示确认提示。"
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("已收到预约信息。我们会尽快和你确认合适的到店时间。");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        你的称呼
        <input name="name" autoComplete="name" placeholder="例如：张女士" />
      </label>
      <label>
        宠物类型
        <select name="pet" defaultValue="小型犬">
          <option>小型犬</option>
          <option>中大型犬</option>
          <option>猫咪</option>
          <option>幼宠第一次洗护</option>
        </select>
      </label>
      <label>
        想预约的服务
        <select name="service" defaultValue="清爽基础洗护">
          <option>清爽基础洗护</option>
          <option>精致造型洗剪</option>
          <option>敏感皮毛养护</option>
          <option>先咨询再决定</option>
        </select>
      </label>
      <label>
        期望到店时间
        <input name="preferredTime" type="datetime-local" />
      </label>
      <label>
        联系电话
        <input name="phone" inputMode="tel" autoComplete="tel" placeholder="用于确认预约时间" />
      </label>
      <label>
        特别说明
        <textarea
          name="message"
          placeholder="例如：怕吹风、容易打结、皮肤敏感、想保留的造型"
        />
      </label>
      <button className="button" type="submit">
        提交预约信息
      </button>
      <p className="form-note" role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
