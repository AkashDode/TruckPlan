
pipeline {
    agent any

    tools {
        jdk 'Java-17'
        maven 'Maven-3.8.4'
        nodejs 'NodeJS-20'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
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

    triggers {
        // GitHub webhook is configured in the Jenkins job.
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out TruckPlan source code'

                checkout scm

                sh '''
                    echo "Repository: TruckPlan"
                    echo "Branch: ${BRANCH_NAME:-main}"
                    git log -1 --oneline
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
                echo 'Installing React frontend dependencies'

                sh '''
                    npm ci
                '''
            }
        }

        stage('Frontend Build') {
            steps {
                echo 'Building TruckPlan React application'

                sh '''
                    npm run build

                    test -f dist/index.html

                    echo "Frontend build completed successfully"
                '''
            }
        }

        stage('Backend Test and Package') {
            steps {
                dir('backend') {
                    echo 'Testing and packaging Spring Boot backend'

                    sh '''
                        mvn clean test package
                    '''

                    sh '''
                        test -f target/truckplan.war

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
                script {
                    withSonarQubeEnv('TruckPlan-SonarQube') {
                        sh '''
                            mvn -f backend/pom.xml sonar:sonar \
                              -Dsonar.projectKey=truckplan \
                              -Dsonar.projectName=TruckPlan \
                              -Dsonar.sources=backend/src/main,src \
                              -Dsonar.java.binaries=backend/target/classes \
                              -Dsonar.exclusions=**/node_modules/**,**/dist/**,**/target/**
                        '''
                    }
                }
            }
        }

        stage('Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate(
                        abortPipeline: true
                    )
                }
            }
        }

        stage('Archive Artifacts') {
            steps {
                archiveArtifacts(
                    artifacts: 'dist/**,backend/target/truckplan.war',
                    fingerprint: true
                )

                echo 'TruckPlan artifacts archived successfully'
            }
        }

        stage('Deployment Readiness') {
            steps {
                echo '''
                TruckPlan CI pipeline completed.

                Frontend:
                dist/

                Backend:
                backend/target/truckplan.war

                Next:
                Deploy artifacts to private EC2.
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: TruckPlan CI pipeline completed.'
        }

        failure {
            echo 'FAILED: Check the Jenkins Console Output.'
        }

        always {
            echo 'TruckPlan pipeline execution finished.'
        }
    }
}
