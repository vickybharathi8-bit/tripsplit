
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('frontend') {
                    sh 'npm ci'
                }
            }
        }

        stage('Build Frontend') {
            steps {
                dir('frontend') {
                    sh 'npm run build'
                }
            }
        }

        stage('Deploy to S3') {
            steps {
                dir('frontend') {
                    sh 'aws s3 sync dist/ s3://ec2-bucket-dev/tripsplit/'
                }
            }
        }

        stage('Invalidate CloudFront') {
            steps {
                sh 'aws cloudfront create-invalidation --distribution-id E3LEQIIHZF02J9 --paths "/*"'
            }
        }
    }
}
