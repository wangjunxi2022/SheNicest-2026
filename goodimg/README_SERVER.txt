AI 分析后端在 server 子目录，请先进入该目录再安装与启动：

  cd server
  python3 -m venv .venv
  source .venv/bin/activate
  pip install -r requirements.txt
  cp .env.example .env
  （编辑 .env 填入 DASHSCOPE_API_KEY）
  python app.py

启动后请用浏览器打开（页面与接口同一端口，避免跨域）。默认端口为 5050（避免与 macOS 隔空播放占用 5000 冲突）：

  http://127.0.0.1:5050/

若仍用 python -m http.server 在 8080 打开页面，请另开终端保持 app.py 在运行，且 index.html 里 api-base 可填 http://127.0.0.1:5050

若 .env 里写了 PORT=5000 且仍报 Address already in use，请改为 PORT=5050 或关闭 系统设置 → 通用 → 隔空播放与接力 → 隔空播放接收器

或在项目根目录执行：./start-server.sh（需已按上面在 server 里装好依赖与 .env）
