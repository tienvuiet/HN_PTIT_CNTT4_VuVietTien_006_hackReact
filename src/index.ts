class Audience {
    private static countId = 1;
    public id: number
    constructor(public name: string, public email: string, public phone: string) {
        this.id = Audience.countId++
    }
    getDetails() {
        console.log(`Audience[id: ${this.id}, name: ${this.name}, email: ${this.email}, phone: ${this.phone}]`);
    }
}
abstract class Movie {
    private static nextId = 1;
    public id: number;
    public isShowing: boolean = false;
    constructor(
        public title: string,
        public genre: string,
        public ticketPrice: number
    ) {
        this.id = Movie.nextId++;
    }
    startShow() {
        this.isShowing = true;
    }
    stopShow() {
        this.isShowing = false;
    }
    abstract calculateTicketCost(quantity: number): number;
    abstract getSpecialOffers(): string[];
    abstract getMovieInfo(): string;
}
class ActionMovie extends Movie {
    constructor(title: string, ticketPrice: number) {
        super(title, "Action", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers(): string[] {
        return ["Miễn phí bắp rang", "Tặng poster"];
    }
    getMovieInfo(): string {
        return `Action Movie [id=${this.id}, title=${this.title}, price=${this.ticketPrice}]`;
    }
}
class ComedyMovie extends Movie {
    constructor(title: string, ticketPrice: number) {
        super(title, "Comedy", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        if (quantity > 4) {
            return this.ticketPrice * quantity * 0.9;
        }
        return this.ticketPrice * quantity;
    }
    getSpecialOffers(): string[] {
        return ["Giảm 10% cho nhóm trên 4 người"];
    }
    getMovieInfo(): string {
        return `Comedy Movie [id=${this.id}, title=${this.title}, price=${this.ticketPrice}]`;
    }
}
class AnimationMovie extends Movie {
    constructor(title: string, ticketPrice: number) {
        super(title, "Animation", ticketPrice);
    }
    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity;
    }
    getSpecialOffers(): string[] {
        return ["Giảm giá cho trẻ em dưới 12 tuổi"];
    }
    getMovieInfo(): string {
        return `Animation Movie [id=${this.id}, title=${this.title}, price=${this.ticketPrice}]`;
    }
}
class TicketBooking {
    private static nextId = 1;
    public bookingId: number;
    public totalPrice: number;
    constructor(
        public audience: Audience,
        public movie: Movie,
        public quantity: number
    ) {
        this.bookingId = TicketBooking.nextId++;
        this.totalPrice = movie.calculateTicketCost(quantity);
    }
    getDetails(): string {
        return `Booking [id=${this.bookingId}, audience=${this.audience.name}, movie=${this.movie.title}, quantity=${this.quantity}, totalPrice=${this.totalPrice}]`;
    }

}
class Cinema {
    constructor(
        public movies: Movie[] = [],
        public audiences: Audience[] = [],
        public bookings: TicketBooking[] = []
    ) { }

    addMovie(movie: Movie): void {
        this.movies.push(movie);
        movie.startShow();
        console.log(`Đã thêm phim: ${movie.getMovieInfo()}`);
    }
    addAudience(name: string, email: string, phone: string): Audience {
        const audience = new Audience(name, email, phone);
        this.audiences.push(audience);
        console.log(`Đã thêm khán giả: ${audience.name}, email: ${audience.email}, phone: ${audience.phone}`);
        return audience;
    }


    cancelMovie(movieId: number): void {
        const movie = this.findMovieById(this.movies, movieId);
        if (movie) {
            movie.stopShow();
            console.log(`Phim ${movie.title} đã ngừng chiếu`);
        }
    }
    listShowingMovies(): void {
        const showing = this.movies.filter(m => m.isShowing);
        console.log("Danh sách phim đang chiếu:");
        showing.forEach(m => console.log(m.getMovieInfo()));
    }

    bookTickets(audienceId: number, movieId: number, quantity: number): TicketBooking | null {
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


    calculateTotalRevenue(): number {
        return this.bookings.reduce((sum, b) => sum + b.totalPrice, 0);
    }
    getMovieGenreCount(): void {
        const count = this.movies.reduce((acc: Record<string, number>, m) => {
            acc[m.genre] = (acc[m.genre] || 0) + 1;
            return acc;
        }, {});
        console.log("Dem số lượng phim theo thể loại:", count);
    }
    getMovieSpecialOffers(movieId: number) {
        const movie = this.findMovieById(this.movies, movieId)
        if (!movie) {
            console.log(`khong tim thay movie`);
            return null;
        }
        console.log(`Uu dai cua bo phim co id ${movieId} la :${movie.getSpecialOffers()}`);
    }

    findMovieById(collection: Movie[], id: number): Movie | undefined {
        return collection.find(m => m.id === id);
    }
    findAudienceById(collection: Audience[], id: number): Audience | undefined {
        return collection.find(a => a.id === id);
    }


    exitTheProgram(){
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
cinema.cancelMovie(2)

//5 Hiển thị danh sách phim đang chiếu 
cinema.listShowingMovies();

//6 hien thi dat ve cua mot khan gia
cinema.bookTickets(a1.id, m1.id, 2);
cinema.bookTickets(a2.id, m2.id, 5);
//7 tinh va hien thi tong doanh thu
console.log("Tổng doanh thu:", cinema.calculateTotalRevenue());
//8 dem so luong tung the loai phim
cinema.getMovieGenreCount()
//10 hien thi uu dai cua mot bo phim 
cinema.getMovieSpecialOffers(4)
cinema.getMovieSpecialOffers(1)
//11 Thoat truong trinh
cinema.exitTheProgram()