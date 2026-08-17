from flask import (
    Blueprint,
    render_template,
    request,
    redirect,
    url_for,
    flash
)

from werkzeug.security import (
    generate_password_hash,
    check_password_hash
)

from flask_login import (
    login_user,
    logout_user,
    login_required,
    current_user
)

from models import db, User

main = Blueprint("main", __name__)


@main.route("/")
def home():
    return render_template("home.html")

@main.route("/register", methods=["GET", "POST"])
def register():

    if request.method == "POST":

        fullname = request.form.get("fullname", "").strip()
        username = request.form.get("username", "").strip()
        email = request.form.get("email", "").strip()
        phone = request.form.get("phone", "").strip()
        password = request.form.get("password", "")
        confirm_password = request.form.get("confirm", "")

        # Required fields
        if not fullname or not username or not email or not password:
            flash("Please fill all required fields.")
            return redirect(url_for("main.register"))

        # Password confirmation
        if confirm_password and password != confirm_password:
            flash("Passwords do not match.")
            return redirect(url_for("main.register"))

        # Existing email
        existing_email = User.query.filter_by(
            email=email
        ).first()

        if existing_email:
            flash("Email already exists.")
            return redirect(url_for("main.register"))

        # Existing username
        existing_username = User.query.filter_by(
            username=username
        ).first()

        if existing_username:
            flash("Username already exists.")
            return redirect(url_for("main.register"))

        # Hash password
        hashed_password = generate_password_hash(password)

        # Create user
        user = User(
            fullname=fullname,
            username=username,
            email=email,
            phone=phone,
            password=hashed_password,
            status="Offline"
        )

        db.session.add(user)
        db.session.commit()

        flash("Registration successful! Please login.")

        return redirect(url_for("main.login"))

    return render_template("register.html")



@main.route("/login", methods=["GET", "POST"])
def login():

    if request.method == "POST":

        email = request.form.get("email", "").strip()
        password = request.form.get("password", "")

        user = User.query.filter_by(
            email=email
        ).first()

        if user and check_password_hash(
            user.password,
            password
        ):

            login_user(user)

            user.status = "Online"
            db.session.commit()

            return redirect(url_for("main.dashboard"))

        flash("Invalid email or password.")

    return render_template("login.html")

@main.route("/dashboard")
@login_required
def dashboard():

    return render_template(
        "dashboard.html",
        user=current_user
    )


@main.route("/logout")
@login_required
def logout():

    current_user.status = "Offline"
    db.session.commit()

    logout_user()

    return redirect(url_for("main.home"))