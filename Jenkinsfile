
pipeline {
    agent any

    tools {
        jdk 'JDK21'
        maven 'Maven3.8'
        nodejs 'NodeJS-26'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)

        buildDiscarder(logRotator(
            numToKeepStr: '10',
            artifactNumToKeepStr: '5'
        ))

        timeout(time: 30, unit: 'MINUTES')
    }

    environment {
        FRONTEND_DIR = '.'
        BACKEND_DIR = 'backend'
        SONAR_PROJECT_KEY = 'truckplan'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out TruckPlan source code'

                checkout scm

                sh '''
                    echo "===== REPOSITORY ====="
                    git remote -v
                    git log -1 --oneline

                    echo "===== SOURCE DIRECTORY ====="
                    ls -la
                '''
            }
        }

        stage('Verify Tools') {
            steps {
                sh '''
                    echo "===== JAVA ====="
                    java -version

                    echo "===== MAVEN ====="
                    mvn -version

                    echo "===== NODE ====="
                    node -v

                    echo "===== NPM ====="
                    npm -v

                    echo "===== GIT ====="
                    git --version
                '''
            }
        }

        stage('Frontend Install') {
            steps {
                echo 'Installing frontend dependencies'

                sh 'npm ci'
            }
        }

        stage('Frontend Build') {
            steps {
                echo 'Building TruckPlan React frontend'

                sh '''
                    npm run build

                    if [ ! -f dist/index.html ]; then
                        echo "ERROR: Frontend build output not found"
                        exit 1
                    fi

                    echo "Frontend build successful"
                    ls -lh dist/
                '''
            }
        }

        stage('Backend Test and Package') {
            steps {
                echo 'Building TruckPlan Spring Boot backend'

                dir('backend') {
                    sh '''
                        mvn clean package

                        if [ ! -f target/truckplan.war ]; then
                            echo "ERROR: WAR file not generated"
                            exit 1
                        fi

                        echo "Backend WAR generated successfully"
                        ls -lh target/truckplan.war
                    '''
                }
            }

            post {
                always {
                    junit(
                        testResults: 'backend/target/surefire-reports/*.xml',
                        allowEmptyResults: true
                    )
                }
            }
        }

        stage('SonarQube Analysis') {
            steps {
                echo 'Running SonarQube analysis for TruckPlan backend'

                withSonarQubeEnv('TruckPlan-SonarQube') {
                    sh '''
                        mvn -f backend/pom.xml sonar:sonar \
                          -Dsonar.projectKey=truckplan \
                          -Dsonar.projectName=TruckPlan \
                          -Dsonar.sources=src/main/java \
                          -Dsonar.java.binaries=target/classes
                    '''
                }
            }
        }

        stage('Quality Gate') {
            steps {
                echo 'Waiting for SonarQube Quality Gate result'

                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate(
                        abortPipeline: true
                    )
                }
            }
        }

        stage('Archive Artifacts') {
            steps {
                echo 'Archiving TruckPlan deployment artifacts'

                archiveArtifacts(
                    artifacts: 'dist/**,backend/target/truckplan.war',
                    fingerprint: true
                )
            }
        }

        stage('Deployment Readiness') {
            steps {
                echo '''
                ========================================
                   TRUCKPLAN CI PIPELINE COMPLETED
                ========================================

                Frontend:
                dist/

                Backend:
                backend/target/truckplan.war

                Next:
                Deploy artifacts to private EC2 using SSM.
                ========================================
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: TruckPlan CI pipeline completed.'
        }

        failure {
            echo 'FAILED: Check Jenkins Console Output.'
        }

        always {
            echo 'TruckPlan pipeline execution finished.'
        }
    }
}
