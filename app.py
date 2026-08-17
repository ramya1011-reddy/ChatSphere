from flask import Flask
from flask_socketio import SocketIO, send
from flask_login import LoginManager

from config import Config
from models import db, User
app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)


login_manager = LoginManager()
login_manager.login_view = "main.login"
login_manager.init_app(app)


@login_manager.user_loader
def load_user(user_id):
    return db.session.get(User, int(user_id))

socketio = SocketIO(
    app,
    async_mode="threading"
)


@socketio.on("message")
def handle_message(message):
    send(message, broadcast=True)

from routes import main

app.register_blueprint(main)


with app.app_context():
    db.create_all()


if __name__ == "__main__":

    print("\n========== REGISTERED ROUTES ==========")
    print(app.url_map)
    print("=======================================\n")

    socketio.run(
        app,
        host="127.0.0.1",
        port=5000,
        debug=True,
        use_reloader=False
    )