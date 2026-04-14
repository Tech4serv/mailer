export class RandomizationService {
  private static firstNames = [
    'James', 'Robert', 'John', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Christopher',
    'Charles', 'Daniel', 'Matthew', 'Anthony', 'Mark', 'Donald', 'Steven', 'Paul', 'Andrew', 'Joshua',
    'Kenneth', 'Kevin', 'Brian', 'George', 'Timothy', 'Ronald', 'Jason', 'Edward', 'Jeffrey', 'Ryan',
    'Jacob', 'Gary', 'Nicholas', 'Eric', 'Jonathan', 'Stephen', 'Larry', 'Justin', 'Scott', 'Brandon',
    'Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen',
    'Lisa', 'Nancy', 'Betty', 'Helen', 'Sandra', 'Donna', 'Carol', 'Ruth', 'Sharon', 'Michelle',
    'Laura', 'Sarah', 'Kimberly', 'Deborah', 'Dorothy', 'Lisa', 'Nancy', 'Karen', 'Betty', 'Helen',
    'Sandra', 'Donna', 'Carol', 'Ruth', 'Sharon', 'Michelle', 'Laura', 'Emily', 'Kimberly', 'Deborah'
  ];

  private static lastNames = [
    'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
    'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin',
    'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson',
    'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
    'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'
  ];

  private static streetNames = [
    'Main St', 'Oak Ave', 'Pine St', 'Maple Ave', 'Cedar St', 'Elm St', 'Washington Ave', 'Park Ave',
    'Lincoln St', 'Jefferson Ave', 'Madison St', 'Jackson Ave', 'Franklin St', 'Church St', 'Spring St',
    'High St', 'School St', 'State St', 'Broad St', 'Union St', 'Water St', 'Market St', 'Center St',
    'Mill St', 'River Rd', 'Sunset Blvd', 'Highland Ave', 'Valley Rd', 'Hill St', 'Grove St'
  ];

  private static cities = [
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego',
    'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco',
    'Indianapolis', 'Seattle', 'Denver', 'Washington', 'Boston', 'El Paso', 'Nashville', 'Detroit',
    'Oklahoma City', 'Portland', 'Las Vegas', 'Memphis', 'Louisville', 'Baltimore', 'Milwaukee', 'Albuquerque',
    'Tucson', 'Fresno', 'Sacramento', 'Kansas City', 'Long Beach', 'Mesa', 'Atlanta', 'Colorado Springs'
  ];

  private static states = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS',
    'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY',
    'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
  ];

  private static companies = [
    'Tech Solutions Inc', 'Global Dynamics LLC', 'Innovation Corp', 'Digital Systems Ltd', 'Advanced Technologies',
    'Future Enterprises', 'Smart Solutions Group', 'Premier Services Inc', 'Elite Systems Corp', 'Nexus Technologies',
    'Quantum Solutions', 'Apex Industries', 'Vertex Corporation', 'Summit Technologies', 'Prime Innovations',
    'Core Systems Inc', 'Alpha Dynamics', 'Beta Solutions', 'Gamma Technologies', 'Delta Enterprises'
  ];

  private static products = [
    'Premium Software License', 'Professional Service Package', 'Enterprise Solution', 'Advanced Analytics Tool',
    'Cloud Storage Plan', 'Security Suite', 'Productivity Bundle', 'Development Framework', 'API Access Plan',
    'Consulting Services', 'Training Program', 'Support Package', 'Integration Service', 'Custom Solution',
    'Mobile App License', 'Database Solution', 'Monitoring Tool', 'Backup Service', 'Collaboration Platform'
  ];

  private static getRandomElement<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  private static generateRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private static generateRandomString(length: number, chars: string): string {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  private static generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  private static generateShortUUID(): string {
    return Math.random().toString(36).substr(2, 8);
  }

  private static replacements: Record<string, () => string> = {
    '$random_name': () => {
      const firstName = this.getRandomElement(this.firstNames);
      const lastName = this.getRandomElement(this.lastNames);
      return `${firstName} ${lastName}`;
    },
    
    '$random_first_name': () => this.getRandomElement(this.firstNames),
    
    '$random_last_name': () => this.getRandomElement(this.lastNames),
    
    '$random_address': () => {
      const number = this.generateRandomNumber(100, 9999);
      const street = this.getRandomElement(this.streetNames);
      const city = this.getRandomElement(this.cities);
      const state = this.getRandomElement(this.states);
      const zip = this.generateRandomNumber(10000, 99999);
      return `${number} ${street}, ${city}, ${state} ${zip}`;
    },
    
    '$random_city': () => this.getRandomElement(this.cities),
    
    '$random_state': () => this.getRandomElement(this.states),
    
    '$random_zip': () => this.generateRandomNumber(10000, 99999).toString(),
    
    '$random_phone': () => {
      const area = this.generateRandomNumber(200, 999);
      const exchange = this.generateRandomNumber(200, 999);
      const number = this.generateRandomNumber(1000, 9999);
      return `(${area}) ${exchange}-${number}`;
    },
    
    '$random_email': () => {
      const firstName = this.getRandomElement(this.firstNames).toLowerCase();
      const lastName = this.getRandomElement(this.lastNames).toLowerCase();
      const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'company.com'];
      const domain = this.getRandomElement(domains);
      return `${firstName}.${lastName}@${domain}`;
    },
    
    '$invoice_no': () => {
      const letters = this.generateRandomString(3, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
      const numbers = this.generateRandomNumber(10000, 99999);
      return `${letters}${numbers}`;
    },
    
    '$product_no': () => this.generateRandomNumber(1000000, 9999999).toString(),
    
    '$order_no': () => {
      const prefix = this.generateRandomString(2, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
      const numbers = this.generateRandomNumber(100000, 999999);
      return `${prefix}-${numbers}`;
    },
    
    '$uuid': () => this.generateUUID(),
    
    '$short_uuid': () => this.generateShortUUID(),
    
    '$random_company': () => this.getRandomElement(this.companies),
    
    '$random_product': () => this.getRandomElement(this.products),
    
    '$random_price': () => {
      const price = (Math.random() * 1000 + 10).toFixed(2);
      return `$${price}`;
    },
    
    '$random_date': () => {
      const start = new Date(2024, 0, 1);
      const end = new Date(2024, 11, 31);
      const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
      return randomDate.toLocaleDateString('en-US');
    },
    
    '$random_time': () => {
      const hour = this.generateRandomNumber(1, 12);
      const minute = this.generateRandomNumber(0, 59).toString().padStart(2, '0');
      const ampm = Math.random() > 0.5 ? 'AM' : 'PM';
      return `${hour}:${minute} ${ampm}`;
    },
    
    '$random_number': () => this.generateRandomNumber(1, 1000).toString(),
    
    '$random_amount': () => {
      const amount = this.generateRandomNumber(100, 10000);
      return amount.toLocaleString();
    },
    
    '$random_percentage': () => `${this.generateRandomNumber(1, 100)}%`,
    
    '$random_website': () => {
      const domains = ['example.com', 'company.org', 'business.net', 'service.co', 'solutions.io'];
      return `www.${this.getRandomElement(domains)}`;
    },
    
    '$random_department': () => {
      const departments = ['Sales', 'Marketing', 'Engineering', 'Support', 'Finance', 'HR', 'Operations', 'Legal'];
      return this.getRandomElement(departments);
    },
    
    '$random_title': () => {
      const titles = ['Manager', 'Director', 'Specialist', 'Coordinator', 'Analyst', 'Executive', 'Associate', 'Lead'];
      return this.getRandomElement(titles);
    }
  };

  static processText(text: string): string {
    let processedText = text;
    
    // Replace all placeholders
    Object.entries(this.replacements).forEach(([placeholder, generator]) => {
      const regex = new RegExp(placeholder.replace('$', '\\$'), 'g');
      processedText = processedText.replace(regex, generator);
    });
    
    return processedText;
  }

  static getAvailablePlaceholders(): string[] {
    return Object.keys(this.replacements);
  }

  static getPlaceholderDescription(placeholder: string): string {
    const descriptions: Record<string, string> = {
      '$random_name': 'Full name (e.g., John Smith)',
      '$random_first_name': 'First name only',
      '$random_last_name': 'Last name only',
      '$random_address': 'Complete US address',
      '$random_city': 'US city name',
      '$random_state': 'US state abbreviation',
      '$random_zip': '5-digit ZIP code',
      '$random_phone': 'US phone number format',
      '$random_email': 'Email address',
      '$invoice_no': 'Invoice number (e.g., ABC12345)',
      '$product_no': '7-digit product number',
      '$order_no': 'Order number (e.g., AB-123456)',
      '$uuid': 'Full UUID',
      '$short_uuid': '8-character short UUID',
      '$random_company': 'Company name',
      '$random_product': 'Product name',
      '$random_price': 'Price with $ symbol',
      '$random_date': 'Date in MM/DD/YYYY format',
      '$random_time': 'Time in 12-hour format',
      '$random_number': 'Random number 1-1000',
      '$random_amount': 'Formatted number amount',
      '$random_percentage': 'Percentage (e.g., 25%)',
      '$random_website': 'Website URL',
      '$random_department': 'Department name',
      '$random_title': 'Job title'
    };
    
    return descriptions[placeholder] || 'Unknown placeholder';
  }
}