# Mock API Hub

## Overview

Mock API Hub is an open-source API platform providing comprehensive mock data for cricket, sports, and various other endpoints for developers to learn API integration and build their portfolio projects. This project offers a rich collection of mock data including cricket players, teams, stadiums, equipment, matches, quotes, and interesting facts.

## Problem Statement

Developers often struggle to find reliable, free, and easy-to-use mock APIs for learning and building portfolio projects. Mock API Hub solves this by providing a centralized platform with various mock data endpoints that can be used to learn API handling in any programming language.

## What is Mock API Hub?

Mock API Hub is a community-driven initiative that provides developers with free and accessible mock APIs for their projects. The platform focuses on providing realistic mock data for sports (especially cricket) and other domains, with various endpoints for developers to integrate into their applications.

### Key Features:

1. **Free and Open Source**: Completely free to use with no cost limitations. The source code is available for customization and contribution.

2. **Cricket-Focused Data**: Comprehensive cricket data including:
   - Cricket Players (Legends and current players with detailed stats)
   - Cricket Teams (International teams with rankings and records)
   - Cricket Stadiums (Famous venues around the world)
   - Cricket Equipment (Bats, balls, protective gear, and more)
   - Cricket Matches (Historical match data and results)
   - Cricket Quotes (Inspirational quotes from cricket legends)
   - Cricket Facts (Interesting trivia and records)

3. **Easy Integration**: Simple RESTful API endpoints with clear documentation make integration straightforward.

4. **Local or Cloud Deployment**: Run locally for development or deploy to a cloud platform for production use.

5. **Learning Resource**: Perfect for developers learning API integration, building portfolio projects, or creating cricket-related applications.

6. **Beginner-Friendly**: Includes kitchen-sink testing endpoints for developers to practice API handling basics.

7. **Advanced Features**: Also includes complex applications like social media, e-commerce, chat, and todo systems for advanced learning.

## API Endpoints

### Public Cricket APIs

- **Players**: `/api/v1/public/cricket-players`
- **Teams**: `/api/v1/public/cricket-teams`
- **Stadiums**: `/api/v1/public/cricket-stadiums`
- **Equipment**: `/api/v1/public/cricket-equipment`
- **Matches**: `/api/v1/public/cricket-matches`
- **Quotes**: `/api/v1/public/cricket-quotes`
- **Facts**: `/api/v1/public/cricket-facts`

### Kitchen Sink APIs (Testing)

- HTTP Methods
- Status Codes
- Request Inspection
- Response Inspection
- Cookies
- Redirects
- Images

### Advanced App APIs

- Social Media (Posts, Comments, Likes, Follows)
- E-commerce (Products, Orders, Cart, Coupons)
- Chat Application (Real-time messaging)
- Todo Application
- User Authentication

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com)
- [Yarn](https://yarnpkg.com/) or npm

### Using Docker (Recommended)

1. Install [Docker](https://www.docker.com/) on your machine
2. Clone the project repository:
   ```bash
   git clone <your-repo-url>
   cd sportsapi-hub
   ```
3. Create `.env` file in the root folder and copy content from `.env.sample`
4. Run Docker Compose:
   ```bash
   docker-compose up --build --attach backend
   ```
5. Access the APIs at `http://localhost:8080`

### Running Locally

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd sportsapi-hub
   ```

2. Install dependencies:
   ```bash
   yarn install
   # or
   npm install
   ```

3. Create `.env` file and configure your environment variables (copy from `.env.sample`)

4. Start the development server:
   ```bash
   yarn start
   # or
   npm start
   ```

5. Access the APIs at `http://localhost:8080`

## Usage Examples

### Get All Cricket Players
```bash
GET /api/v1/public/cricket-players?page=1&limit=10
```

### Get Random Cricket Quote
```bash
GET /api/v1/public/cricket-quotes/quote/random
```

### Search Cricket Equipment
```bash
GET /api/v1/public/cricket-equipment?query=bat
```

### Get Stadium by ID
```bash
GET /api/v1/public/cricket-stadiums/1
```

## API Documentation

Once the server is running, visit the Swagger documentation at:
```
http://localhost:8080/
```

## Contributing

Contributions are welcome! Here's how you can contribute:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature-name`)
3. Make your changes
4. Run tests to ensure everything works
5. Commit your changes (`git commit -m 'Add some feature'`)
6. Push to the branch (`git push origin feature/your-feature-name`)
7. Open a Pull Request

### Contribution Guidelines

- Ensure your code follows the existing code style
- Add tests for new features
- Update documentation as needed
- Keep commits focused and descriptive

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT, Passport.js
- **Real-time**: Socket.io
- **Testing**: Playwright
- **Documentation**: Swagger

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## Author

**Badru Siddique**

## Acknowledgments

This project was inspired by and built upon the excellent foundation of [FreeAPI by Hitesh Choudhary](https://github.com/hiteshchoudhary/apihub). The original project's architecture and approach to creating educational APIs served as the technical foundation for this mock API hub.

**What makes Mock API Hub different:**
- Complete cricket/sports mock data with realistic examples
- Cricket-specific mock endpoints (players, teams, stadiums, equipment, matches, facts, quotes)
- All cricket mock data is originally researched and compiled
- Tailored for developers learning API integration with realistic mock data

Special thanks to:
- Hitesh Choudhary for creating the FreeAPI project and making it open source
- The cricket community for the rich history and data
- All contributors to the open-source community

## Support

If you find this project helpful, please consider:
- Starring the repository
- Sharing it with other developers
- Contributing to the codebase
- Reporting issues or suggesting features

## Roadmap

- [ ] Add more cricket statistics
- [ ] Include other sports (Football, Basketball, etc.)
- [ ] Add real-time match updates
- [ ] Create mobile app examples
- [ ] Add GraphQL support
- [ ] Expand documentation with tutorials

---

**Happy Coding! 🏏**
