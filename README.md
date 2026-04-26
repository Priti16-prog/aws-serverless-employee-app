#  AWS Serverless Employee Management App

A cloud-native serverless web application built on AWS for managing employee records using scalable, secure, and cost-effective services without managing servers.

---

##  Architecture

This application uses a fully serverless architecture on AWS:

- **Amazon S3** – Static website hosting  
- **Amazon CloudFront** – Global content delivery with HTTPS  
- **Amazon API Gateway** – REST API integration  
- **AWS Lambda** – Backend business logic  
- **Amazon DynamoDB** – NoSQL database for employee records  
- **Amazon Route 53** – DNS management  
- **AWS Certificate Manager (ACM)** – SSL certificate management  

### Data Flow
`User → CloudFront → S3 → API Gateway → Lambda → DynamoDB`

---

##  Tech Stack

- HTML5  
- CSS3  
- JavaScript  
- AWS Lambda  
- Amazon API Gateway  
- Amazon DynamoDB  
- Amazon S3  
- Amazon CloudFront  
- Amazon Route 53  

---

##  Features

- Add employee records  
- Retrieve employee records  
- Serverless CRUD architecture  
- Secure frontend hosting with CloudFront  
- API integration with DynamoDB  
- Scalable and cost-efficient deployment  

---

##  Deployment Steps

1. Create a DynamoDB table with `employeeid` as Partition Key  
2. Configure Lambda function with DynamoDB permissions  
3. Create GET and POST methods in API Gateway and enable CORS  
4. Update API endpoint in `script.js`  
5. Upload frontend files to S3  
6. Configure CloudFront distribution and Route 53 domain mapping  

---

##  Project Structure

```text
aws-serverless-employee-app/
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── lambda/
│   └── lambda_function.py
│
├── docs/
│   └── architecture-diagram.png
│
└── README.md
```

---

## Author
**Pritiparna Panda**
