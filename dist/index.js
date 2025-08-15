class Audience {
    constructor(name, email, phone) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.id = Audience.countId++;
    }
    getDetails() {
        console.log(`Audience[id: ${this.id}, name: ${this.name}, email: ${this.email}, phone: ${this.phone}]`);
    }
}
Audience.countId = 1;
class Movie {
    constructor(title, genre, ticketPrice) {
        this.title = title;
        this.genre = genre;
        this.ticketPrice = ticketPrice;
        this.isShowing = false;
        this.id = Movie.nextId++;
    }
    startShow() {
        this.isShowing = true;
    }
    stopShow() {
        this.isShowing = false;
    }
}
Movie.nextId = 1;
class ActionMovie extends Movie {
    constructor(title, ticketPrice) {
        super(title, "Action", ticketPrice);
    }
    calculateTicketCost(quantity) {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers() {
        return ["Miễn phí bắp rang", "Tặng poster"];
    }
    getMovieInfo() {
        return `Action Movie [id=${this.id}, title=${this.title}, price=${this.ticketPrice}]`;
    }
}
class ComedyMovie extends Movie {
    constructor(title, ticketPrice) {
        super(title, "Comedy", ticketPrice);
    }
    calculateTicketCost(quantity) {
        if (quantity > 4) {
            return this.ticketPrice * quantity * 0.9;
        }
        return this.ticketPrice * quantity;
    }
    getSpecialOffers() {
        return ["Giảm 10% cho nhóm trên 4 người"];
    }
    getMovieInfo() {
        return `Comedy Movie [id=${this.id}, title=${this.title}, price=${this.ticketPrice}]`;
    }
}
class AnimationMovie extends Movie {
    constructor(title, ticketPrice) {
        super(title, "Animation", ticketPrice);
    }
    calculateTicketCost(quantity) {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers() {
        return ["Giảm giá cho trẻ em dưới 12 tuổi"];
    }
    getMovieInfo() {
        return `Animation Movie [id=${this.id}, title=${this.title}, price=${this.ticketPrice}]`;
    }
}
class TicketBooking {
    constructor(audience, movie, quantity) {
        this.audience = audience;
        this.movie = movie;
        this.quantity = quantity;
        this.bookingId = TicketBooking.nextId++;
        this.totalPrice = movie.calculateTicketCost(quantity);
    }
    getDetails() {
        return `Booking [id=${this.bookingId}, audience=${this.audience.name}, movie=${this.movie.title}, quantity=${this.quantity}, totalPrice=${this.totalPrice}]`;
    }
}
TicketBooking.nextId = 1;
class Cinema {
    constructor(movies = [], audiences = [], bookings = []) {
        this.movies = movies;
        this.audiences = audiences;
        this.bookings = bookings;
    }
    addMovie(movie) {
        this.movies.push(movie);
        movie.startShow();
        console.log(`Đã thêm phim: ${movie.getMovieInfo()}`);
    }
    addAudience(name, email, phone) {
        const audience = new Audience(name, email, phone);
        this.audiences.push(audience);
        console.log(`Đã thêm khán giả: ${audience.name}, email: ${audience.email}, phone: ${audience.phone}`);
        return audience;
    }
    cancelMovie(movieId) {
        const movie = this.findMovieById(this.movies, movieId);
        if (movie) {
            movie.stopShow();
            console.log(`Phim ${movie.title} đã ngừng chiếu`);
        }
    }
    listShowingMovies() {
        const showing = this.movies.filter(m => m.isShowing);
        console.log("Danh sách phim đang chiếu:");
        showing.forEach(m => console.log(m.getMovieInfo()));
    }
    bookTickets(audienceId, movieId, quantity) {
        const audience = this.findAudienceById(this.audiences, audienceId);
        const movie = this.findMovieById(this.movies, movieId);
        if (!audience || !movie || !movie.isShowing) {
            console.log("Không thể đặt vé");
            return null;
        }
        const booking = new TicketBooking(audience, movie, quantity);
        this.bookings.push(booking);
        console.log(`Đặt vé thành công: ${booking.getDetails()}`);
        return booking;
    }
    calculateTotalRevenue() {
        return this.bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    }
    getMovieGenreCount() {
        const count = this.movies.reduce((acc, m) => {
            acc[m.genre] = (acc[m.genre] || 0) + 1;
            return acc;
        }, {});
        console.log("Dem số lượng phim theo thể loại:", count);
    }
    getMovieSpecialOffers(movieId) {
        const movie = this.findMovieById(this.movies, movieId);
        if (!movie) {
            console.log(`khong tim thay movie`);
            return null;
        }
        console.log(`Uu dai cua bo phim co id ${movieId} la :${movie.getSpecialOffers()}`);
    }
    findMovieById(collection, id) {
        return collection.find(m => m.id === id);
    }
    findAudienceById(collection, id) {
        return collection.find(a => a.id === id);
    }
    exitTheProgram() {
        console.log(`Da thoat chuong trinh`);
    }
}
const cinema = new Cinema();
//1 Thêm khán giả mới. 
const a1 = cinema.addAudience("Vu Viet Tien", "tien@gmail.com", "0123456789");
const a2 = cinema.addAudience("Tran Huyen Diep", "dei@gmail.com", "0987654321");
//2 Thêm phim mới
const m1 = new ActionMovie("Sieu Nhan", 100000);
const m2 = new ComedyMovie("Mr. Bist", 80000);
const m3 = new AnimationMovie("Doraemon", 60000);
//3 Đặt vé 
cinema.addMovie(m1);
cinema.addMovie(m2);
cinema.addMovie(m3);
//4 Ngung chieu phim
cinema.cancelMovie(2);
//5 Hiển thị danh sách phim đang chiếu 
cinema.listShowingMovies();
//6 hien thi dat ve cua mot khan gia
cinema.bookTickets(a1.id, m1.id, 2);
cinema.bookTickets(a2.id, m2.id, 5);
//7 tinh va hien thi tong doanh thu
console.log("Tổng doanh thu:", cinema.calculateTotalRevenue());
//8 dem so luong tung the loai phim
cinema.getMovieGenreCount();
//10 hien thi uu dai cua mot bo phim 
cinema.getMovieSpecialOffers(4);
cinema.getMovieSpecialOffers(1);
//11 Thoat truong trinh
cinema.exitTheProgram();
