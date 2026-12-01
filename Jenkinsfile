pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    environment {
        PAGES_REPOSITORY = 'git@github.com:Akash04471/devops-lab7.git'
    }

    stages {
        stage('Install') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Build') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Test') {
            steps {
                bat 'npm test'
            }
        }

        stage('Deploy to GitHub Pages') {
            when {
                branch 'main'
            }
            steps {
                sshagent(credentials: ['github-pages-deploy-key']) {
                    bat '''
                        git clone --depth 1 --branch gh-pages "%PAGES_REPOSITORY%" pages
                        git -C pages rm -r --ignore-unmatch .
                        xcopy dist pages /E /I /Y
                        git -C pages config user.name "Jenkins"
                        git -C pages config user.email "jenkins@users.noreply.github.com"
                        git -C pages add -A
                        git -C pages diff --cached --quiet || git -C pages commit -m "Deploy build %BUILD_NUMBER%"
                        git -C pages push origin gh-pages
                        rmdir /s /q pages
                    '''
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'dist/**', fingerprint: true
        }
    }
}
