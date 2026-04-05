"""
构图引导 — AI 分析后端：读取 DashScope 环境变量，转发到百炼兼容 OpenAI 的多模态接口。
前端请求：POST /api/analyze  body: { "image": "data:image/jpeg;base64,..." }
返回：{ "photographer": "markdown字符串", "subject": "markdown字符串" }
"""

import json
import os
import re
from typing import Any

import requests
from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

load_dotenv()

# 项目根目录（server 的上一级）：用于托管静态页，与 API 同端口可避免跨域 Failed to fetch
_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
_ASSETS = os.path.join(_ROOT, "assets")

app = Flask(__name__)
# 允许任意来源访问 API（例如页面在 8080、接口在 5050）
CORS(
    app,
    resources={r"/*": {"origins": "*"}},
    supports_credentials=False,
    allow_headers=["Content-Type", "Authorization"],
    methods=["GET", "POST", "OPTIONS", "HEAD"],
)

API_KEY = os.getenv("DASHSCOPE_API_KEY", "").strip()
MODEL = os.getenv("DASHSCOPE_MODEL", "qwen-vl-max").strip()
BASE_URL = os.getenv(
    "DASHSCOPE_BASE_URL", "https://dashscope.aliyuncs.com/compatible-mode/v1"
).rstrip("/")
# 默认 5050：macOS 上 5000 常被「隔空播放接收器」(AirPlay) 占用
PORT = int(os.getenv("PORT", "5050"))

SYSTEM_PROMPT = """你是摄影与构图助手。用户会上传一张「预构图」照片（含场景与叠加的小人示意）。
请严格只输出一个 JSON 对象（不要 Markdown 代码围栏），格式为：
{"photographer": "...", "subject": "..."}
其中：
- photographer：给拍摄者的建议，使用 Markdown（可含分级标题、列表），侧重取景、机位、焦段、光线、构图线等。
- subject：给被拍摄者的建议，使用 Markdown，侧重姿势、站位、视线、与小人示意的一致性等。
两段内容都要具体、可执行，中文输出。"""


def _parse_json_from_text(text: str) -> dict[str, Any]:
    text = text.strip()
    m = re.search(r"\{[\s\S]*\}", text)
    if not m:
        raise ValueError("模型未返回可解析的 JSON")
    return json.loads(m.group())


def _call_dashscope(image_data_url: str) -> dict[str, str]:
    if not API_KEY:
        raise RuntimeError("未配置 DASHSCOPE_API_KEY，请在 server/.env 中填写")

    url = f"{BASE_URL}/chat/completions"
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": MODEL,
        "messages": [
            {
                "role": "user",
                "content": [
                    {"type": "image_url", "image_url": {"url": image_data_url}},
                    {"type": "text", "text": SYSTEM_PROMPT},
                ],
            }
        ],
    }
    r = requests.post(url, headers=headers, json=payload, timeout=120)
    if not r.ok:
        try:
            err = r.json()
        except Exception:
            err = {"raw": r.text[:500]}
        raise RuntimeError(f"DashScope HTTP {r.status}: {err}")

    data = r.json()
    try:
        content = data["choices"][0]["message"]["content"]
    except (KeyError, IndexError) as e:
        raise RuntimeError(f"响应结构异常: {data!r}") from e

    if isinstance(content, list):
        text = "".join(
            part.get("text", "") if isinstance(part, dict) else str(part) for part in content
        )
    else:
        text = str(content)

    parsed = _parse_json_from_text(text)
    ph = parsed.get("photographer")
    sj = parsed.get("subject")
    if ph is None or sj is None:
        raise ValueError('JSON 中需包含 "photographer" 与 "subject" 字段')
    return {"photographer": str(ph), "subject": str(sj)}


@app.route("/api/analyze", methods=["POST"])
def analyze():
    try:
        body = request.get_json(force=True, silent=False)
    except Exception:
        return jsonify({"error": "请求体需为 JSON"}), 400

    image = body.get("image")
    if not image or not isinstance(image, str):
        return jsonify({"error": "缺少 image 字段（data URL 字符串）"}), 400

    if not image.startswith("data:image/"):
        return jsonify({"error": "image 须为 data:image/...;base64,... 格式"}), 400

    try:
        result = _call_dashscope(image)
        return jsonify(result)
    except Exception as e:
        return jsonify({"error": str(e)}), 502


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"ok": True, "model": MODEL, "has_key": bool(API_KEY)})


@app.route("/", methods=["GET"])
def index_page():
    return send_from_directory(_ROOT, "index.html")


@app.route("/assets/<path:name>", methods=["GET"])
def static_assets(name):
    return send_from_directory(_ASSETS, name)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=PORT, debug=False)
